import { useEffect, useMemo, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { getBooks } from '../api/index.js'
import { asText } from '../utils/text.js'

const subjects = ['All', 'Mathematics', 'Physics', 'English', 'History', 'Chemistry', 'Economics', 'Biology', 'Civics']
const grades = ['All', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'University']

export default function BooksScreen() {
  const navigation = useNavigation()
  const [books, setBooks] = useState([])
  const [selectedSubject, setSelectedSubject] = useState('All')
  const [selectedGrade, setSelectedGrade] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getBooks()
      setBooks(Array.isArray(data) ? data : [])
    } catch (err) {
      setError('Unable to load books right now.')
    } finally {
      setLoading(false)
    }
  }

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesGrade = selectedGrade === 'All' || String(book.grade || '').toLowerCase() === selectedGrade.toLowerCase()
      const matchesSubject = selectedSubject === 'All' || String(book.subject || '').toLowerCase() === selectedSubject.toLowerCase()
      return matchesGrade && matchesSubject
    })
  }, [books, selectedGrade, selectedSubject])

  const openBook = async (url) => {
    if (!url) return
    const normalized = String(url)
    const canOpen = await Linking.canOpenURL(normalized)
    if (canOpen) {
      Linking.openURL(normalized)
    }
  }

  const renderBookItem = ({ item, index }) => (
    <TouchableOpacity style={styles.bookCard} onPress={() => navigation.navigate('MaterialDetail', { id: item._id })}>
      <View style={styles.bookHeader}>
        <Text style={styles.bookTitle}>{asText(item.title, 'Untitled book')}</Text>
        <Text style={styles.bookGrade}>{asText(item.grade, 'N/A')}</Text>
      </View>
      <Text style={styles.bookMeta}>{asText(item.author, 'Minister')}</Text>
      <Text style={styles.bookDescription}>{asText(item.description, 'Helpful study book for this grade.')}</Text>
      {asText(item.fileUrl) ? (
        <TouchableOpacity style={styles.openBtn} onPress={() => openBook(asText(item.fileUrl))}>
          <Text style={styles.openBtnText}>Open book</Text>
        </TouchableOpacity>
      ) : null}
    </TouchableOpacity>
  )

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>Books Library</Text>
        <Text style={styles.subtitle}>Browse curriculum-aligned titles and open study books instantly.</Text>
      </View>

      <View style={styles.filterRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {grades.map((grade) => (
            <TouchableOpacity
              key={grade}
              style={[styles.filterChip, selectedGrade === grade && styles.filterChipActive]}
              onPress={() => setSelectedGrade(grade)}
            >
              <Text style={[styles.filterChipText, selectedGrade === grade && styles.filterChipTextActive]}>{grade}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.filterRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {subjects.map((subject) => (
            <TouchableOpacity
              key={subject}
              style={[styles.filterChip, selectedSubject === subject && styles.filterChipActive]}
              onPress={() => setSelectedSubject(subject)}
            >
              <Text style={[styles.filterChipText, selectedSubject === subject && styles.filterChipTextActive]}>{subject}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {loading ? (
        <ActivityIndicator color="#4a6cf7" style={{ marginTop: 30 }} />
      ) : error ? (
        <Text style={styles.message}>{error}</Text>
      ) : filteredBooks.length === 0 ? (
        <Text style={styles.message}>No books found for this selection.</Text>
      ) : (
        <FlatList
          data={filteredBooks}
          keyExtractor={(item, index) => item._id ? String(item._id) : String(index)}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 40 }}
          renderItem={renderBookItem}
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
  filterRow: { paddingHorizontal: 20, marginBottom: 12 },
  filterScroll: { flexGrow: 0 },
  filterChip: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 22, backgroundColor: '#12122b', borderWidth: 1, borderColor: '#222244', marginRight: 10 },
  filterChipActive: { backgroundColor: '#4a6cf7', borderColor: '#4a6cf7' },
  filterChipText: { color: '#c2c8de' },
  filterChipTextActive: { color: '#fff', fontWeight: '700' },
  message: { color: '#888', textAlign: 'center', marginTop: 30, paddingHorizontal: 20 },
  bookCard: { backgroundColor: '#12122b', marginBottom: 14, borderRadius: 18, padding: 18, borderWidth: 1, borderColor: '#222244' },
  bookHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  bookTitle: { color: '#fff', fontSize: 16, fontWeight: '700', width: '70%' },
  bookGrade: { color: '#4a6cf7', fontSize: 12, fontWeight: '700' },
  bookMeta: { color: '#9aa0b8', fontSize: 13, marginBottom: 10 },
  bookDescription: { color: '#c2c8de', fontSize: 13, lineHeight: 20, marginBottom: 12 },
  openBtn: { backgroundColor: '#4a6cf7', borderRadius: 14, paddingVertical: 12, alignItems: 'center' },
  openBtnText: { color: '#fff', fontWeight: '700' },
})