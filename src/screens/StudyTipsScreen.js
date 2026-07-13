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

export default function StudyTipsScreen() {
  const navigation = useNavigation()
  const [tips, setTips] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchTips()
  }, [])

  const fetchTips = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getMaterials()
      const list = Array.isArray(data) ? data.filter((item) => {
        const itemType = String(item.type || '').toLowerCase()
        return itemType.includes('study tip') || itemType.includes('study tips') || itemType.includes('tip')
      }) : []
      setTips(list)
    } catch (err) {
      setError('Unable to load study tips.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>Study Tips</Text>
        <Text style={styles.subtitle}>Helpful revision strategies and notes from your study community.</Text>
      </View>

      {loading ? (
        <ActivityIndicator color="#4a6cf7" style={{ marginTop: 30 }} />
      ) : error ? (
        <Text style={styles.message}>{error}</Text>
      ) : tips.length === 0 ? (
        <Text style={styles.message}>No study tips found yet.</Text>
      ) : (
        <FlatList
          data={tips}
          keyExtractor={(item, index) => item._id ? String(item._id) : String(index)}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.tipCard}
              onPress={() => navigation.navigate('MaterialDetail', { id: item._id })}
            >
              <Text style={styles.tipTitle}>{asText(item.title, 'Untitled tip')}</Text>
              <Text style={styles.tipMeta}>{asText(item.subject, 'General')} · {asText(item.year, '')}</Text>
              <Text style={styles.tipDescription}>{asText(item.description || item.summary || item.explanation || 'Tap to view details')}</Text>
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
  tipCard: { backgroundColor: '#12122b', borderRadius: 18, borderWidth: 1, borderColor: '#222244', padding: 18, marginBottom: 14, marginHorizontal: 20 },
  tipTitle: { color: '#fff', fontSize: 16, fontWeight: '700', marginBottom: 8 },
  tipMeta: { color: '#9aa0b8', fontSize: 13, marginBottom: 10 },
  tipDescription: { color: '#c2c8de', fontSize: 14, lineHeight: 20 },
})