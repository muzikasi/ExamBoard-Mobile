import { useState, useEffect } from 'react'
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  StyleSheet, ActivityIndicator, ScrollView
} from 'react-native'
import { getMaterials } from '../api/materials.js'
import { useNavigation } from '@react-navigation/native'
import { asText } from '../utils/text.js'

const subjects = [
  { icon: '📐', name: 'Mathematics' },
  { icon: '⚛️', name: 'Physics' },
  { icon: '📚', name: 'English' },
  { icon: '🌍', name: 'History' },
  { icon: '🧪', name: 'Chemistry' },
  { icon: '📊', name: 'Economics' },
]

const chips = ['All', 'Mathematics', 'Physics', 'English', 'History', 'Chemistry', 'Economics']
const years = ['', '2026', '2025', '2024', '2023', '2022', '2021', '2020']

export default function DashboardScreen() {
  const [materials, setMaterials] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [year, setYear] = useState('')
  const [activeChip, setActiveChip] = useState('All')
  const navigation = useNavigation()

  useEffect(() => {
    fetchMaterials()
  }, [])

  const fetchMaterials = async (params = {}) => {
    try {
      setLoading(true)
      const data = await getMaterials(params)
      setMaterials(data)
    } catch (error) {
      console.error('Error fetching materials:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    const params = {}
    if (search) params.search = search
    if (year) params.year = year
    if (activeChip !== 'All') params.subject = activeChip
    fetchMaterials(params)
  }

  const handleChip = (chip) => {
    setActiveChip(chip)
    const params = {}
    if (search) params.search = search
    if (year) params.year = year
    if (chip !== 'All') params.subject = chip
    fetchMaterials(params)
  }

  const handleSubjectCard = (name) => {
    setActiveChip(name)
    fetchMaterials({ subject: name })
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={materials}
        keyExtractor={item => item._id}
        ListHeaderComponent={
          <>
            {/* Header */}
            <View style={styles.hero}>
              <Text style={styles.logo}> ExamBoard</Text>
              <Text style={styles.heroTitle}>Find your study materials</Text>
              <Text style={styles.heroSub}>Past exams, summaries and tips — by subject & year</Text>

              {/* Search */}
              <View style={styles.searchRow}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="🔍 Search..."
                  placeholderTextColor="#555"
                  value={search}
                  onChangeText={setSearch}
                  onSubmitEditing={handleSearch}
                  returnKeyType="search"
                />
                <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
                  <Text style={styles.searchBtnText}>Go</Text>
                </TouchableOpacity>
              </View>

              {/* Year filter */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.yearRow}>
                {years.map(y => (
                  <TouchableOpacity
                    key={y || 'all'}
                    style={[styles.yearChip, year === y && styles.yearChipActive]}
                    onPress={() => { setYear(y); handleSearch() }}
                  >
                    <Text style={[styles.yearChipText, year === y && styles.yearChipTextActive]}>
                      {y || 'All years'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Subject chips */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
              {chips.map(chip => (
                <TouchableOpacity
                  key={chip}
                  style={[styles.chip, activeChip === chip && styles.chipActive]}
                  onPress={() => handleChip(chip)}
                >
                  <Text style={[styles.chipText, activeChip === chip && styles.chipTextActive]}>
                    {chip}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Subject cards */}
            <View style={styles.subjectGrid}>
              {subjects.map((s, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.subjectCard}
                  onPress={() => handleSubjectCard(s.name)}
                >
                  <Text style={styles.subjectIcon}>{s.icon}</Text>
                  <Text style={styles.subjectName}>{s.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Section label */}
            <Text style={styles.sectionLabel}>
              {activeChip === 'All' ? 'Recent uploads' : activeChip} ({materials.length})
            </Text>

            {loading && (
              <ActivityIndicator color="#4a6cf7" style={{ marginTop: 20 }} />
            )}
            {!loading && materials.length === 0 && (
              <Text style={styles.empty}>No materials found.</Text>
            )}
          </>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.materialItem}
            onPress={() => navigation.navigate('MaterialDetail', { id: item._id })}
          >
            <Text style={styles.materialIcon}>{item.fileType === 'pdf' ? '📄' : '🖼️'}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.materialTitle}>{asText(item.title, 'Untitled material')}</Text>
              <Text style={styles.materialMeta}>
                {asText(item.subject, 'General')} · {item.year?.ec || item.year?.gc ? `EC ${item.year.ec || 'N/A'}` : 'Unknown'} · {asText(item.uploadedBy?.name, 'Unknown uploader')}
              </Text>
            </View>
            <Text style={styles.upvote}>▲ {asText(item.upvotes?.length || 0, '0')}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1e' },
  hero: { padding: 20, paddingTop: 56 },
  logo: { fontSize: 20, fontWeight: '800', color: '#4a6cf7', marginBottom: 12 },
  heroTitle: { fontSize: 22, fontWeight: '700', color: '#fff', marginBottom: 4 },
  heroSub: { fontSize: 13, color: '#888', marginBottom: 16 },
  searchRow: { flexDirection: 'row', gap: 8 },
  searchInput: {
    flex: 1, backgroundColor: '#1e1e3a', borderWidth: 1, borderColor: '#333',
    borderRadius: 8, padding: 10, color: '#fff', fontSize: 14
  },
  searchBtn: {
    backgroundColor: '#4a6cf7', borderRadius: 8,
    paddingHorizontal: 16, justifyContent: 'center'
  },
  searchBtnText: { color: '#fff', fontWeight: '600' },
  yearRow: { marginTop: 12 },
  yearChip: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20,
    backgroundColor: '#1e1e3a', borderWidth: 1, borderColor: '#333', marginRight: 8
  },
  yearChipActive: { backgroundColor: '#2a2a4a', borderColor: '#4a6cf7' },
  yearChipText: { color: '#888', fontSize: 12 },
  yearChipTextActive: { color: '#4a6cf7' },
  chipRow: { paddingHorizontal: 20, marginBottom: 16 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
    backgroundColor: '#1e1e3a', borderWidth: 1, borderColor: '#333', marginRight: 8
  },
  chipActive: { backgroundColor: '#4a6cf7', borderColor: '#4a6cf7' },
  chipText: { color: '#888', fontSize: 13 },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  subjectGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: 20, gap: 10, marginBottom: 20
  },
  subjectCard: {
    width: '30%', backgroundColor: '#1e1e3a', borderRadius: 12,
    padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#2a2a4a'
  },
  subjectIcon: { fontSize: 24, marginBottom: 6 },
  subjectName: { color: '#ccc', fontSize: 11, textAlign: 'center' },
  sectionLabel: { color: '#888', fontSize: 13, paddingHorizontal: 20, marginBottom: 10 },
  empty: { color: '#888', textAlign: 'center', marginTop: 20 },
  materialItem: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a2e',
    marginHorizontal: 20, marginBottom: 10, borderRadius: 10,
    padding: 14, borderWidth: 1, borderColor: '#2a2a4a'
  },
  materialIcon: { fontSize: 24, marginRight: 12 },
  materialTitle: { color: '#fff', fontSize: 14, fontWeight: '600', marginBottom: 2 },
  materialMeta: { color: '#666', fontSize: 12 },
  upvote: { color: '#4a6cf7', fontSize: 13 },
})