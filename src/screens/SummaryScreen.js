import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { getMaterials } from '../api/index.js'
import { asText } from '../utils/text.js'

export default function SummaryScreen() {
  const navigation = useNavigation()
  const [summaries, setSummaries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchSummaries()
  }, [])

  const fetchSummaries = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getMaterials()
      const list = Array.isArray(data) ? data.filter((item) => {
        const itemType = String(item.type || '').toLowerCase()
        return itemType.includes('summary') || itemType.includes('summary notes')
      }) : []
      setSummaries(list)
    } catch (err) {
      setError('Unable to load summaries.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>Summary Notes</Text>
        <Text style={styles.subtitle}>Short, clear notes to review exam concepts fast.</Text>
      </View>

      {loading ? (
        <ActivityIndicator color="#4a6cf7" style={{ marginTop: 30 }} />
      ) : error ? (
        <Text style={styles.message}>{error}</Text>
      ) : summaries.length === 0 ? (
        <Text style={styles.message}>No summaries available yet.</Text>
      ) : (
        <FlatList
          data={summaries}
          keyExtractor={(item, index) => item._id ? String(item._id) : String(index)}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.summaryCard}
              onPress={() => navigation.navigate('MaterialDetail', { id: item._id })}
            >
              <Text style={styles.summaryTitle}>{asText(item.title, 'Untitled summary')}</Text>
              <Text style={styles.summaryMeta}>{asText(item.subject, 'General')} · {asText(item.year, '')}</Text>
              <Text style={styles.summaryDescription}>{asText(item.description || item.summary || item.explanation || 'Tap to view details')}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070711' },
  hero: { padding: 24 },
  title: { color: '#fff', fontSize: 26, fontWeight: '800', marginBottom: 8 },
  subtitle: { color: '#9aa0b8', fontSize: 15, lineHeight: 22 },
  message: { color: '#888', textAlign: 'center', marginTop: 30, paddingHorizontal: 20 },
  summaryCard: { backgroundColor: '#12122b', borderRadius: 18, borderWidth: 1, borderColor: '#222244', padding: 18, marginBottom: 14, marginHorizontal: 20 },
  summaryTitle: { color: '#fff', fontSize: 16, fontWeight: '700', marginBottom: 8 },
  summaryMeta: { color: '#9aa0b8', fontSize: 13, marginBottom: 10 },
  summaryDescription: { color: '#c2c8de', fontSize: 14, lineHeight: 20 },
})