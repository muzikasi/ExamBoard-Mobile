import { useState, useEffect } from 'react'
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert
} from 'react-native'
import { getBookmarks, removeBookmark } from '../api/bookmarks.js'
import { useNavigation } from '@react-navigation/native'
import { asText } from '../utils/text.js'

export default function BookmarksScreen() {
  const [bookmarks, setBookmarks] = useState([])
  const [loading, setLoading] = useState(true)
  const navigation = useNavigation()

  useEffect(() => {
    fetchBookmarks()
  }, [])

  const fetchBookmarks = async () => {
    try {
      setLoading(true)
      const data = await getBookmarks()
      setBookmarks(data)
    } catch (error) {
      console.error('Error fetching bookmarks:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = (materialId) => {
    Alert.alert('Remove Bookmark', 'Remove this from your bookmarks?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove', style: 'destructive',
        onPress: async () => {
          try {
            await removeBookmark(materialId)
            setBookmarks(prev => prev.filter(b => b.material._id !== materialId))
          } catch (error) {
            console.error('Error removing bookmark:', error)
          }
        }
      }
    ])
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4a6cf7" />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🔖 My Bookmarks</Text>

      {bookmarks.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyIcon}>🔖</Text>
          <Text style={styles.emptyTitle}>No bookmarks yet</Text>
          <Text style={styles.emptySub}>Save materials to find them here quickly</Text>
          <TouchableOpacity
            style={styles.browseBtn}
            onPress={() => navigation.navigate('Dashboard')}
          >
            <Text style={styles.browseBtnText}>Browse Materials</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={bookmarks}
          keyExtractor={item => item._id}
          contentContainerStyle={{ paddingBottom: 24 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => navigation.navigate('MaterialDetail', { id: item.material._id })}
            >
              <Text style={styles.itemIcon}>
                {item.material.fileType === 'pdf' ? '📄' : '🖼️'}
              </Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{asText(item.material.title, 'Untitled material')}</Text>
                <Text style={styles.itemMeta}>
                  {asText(item.material.subject, 'General')} · {asText(item.material.year, 'Unknown')} · ▲ {asText(item.material.upvotes?.length || 0, '0')}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.removeBtn}
                onPress={() => handleRemove(item.material._id)}
              >
                <Text style={styles.removeBtnText}>✕</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1e' },
  centered: { flex: 1, backgroundColor: '#0f0f1e', justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 22, fontWeight: '700', color: '#fff', padding: 20, paddingTop: 56 },
  emptyBox: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  emptyIcon: { fontSize: 48, marginBottom: 16 },
  emptyTitle: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 8 },
  emptySub: { color: '#888', fontSize: 14, textAlign: 'center', marginBottom: 24 },
  browseBtn: {
    backgroundColor: '#4a6cf7', borderRadius: 8,
    paddingHorizontal: 24, paddingVertical: 12
  },
  browseBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  item: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a2e',
    marginHorizontal: 20, marginBottom: 10, borderRadius: 10,
    padding: 14, borderWidth: 1, borderColor: '#2a2a4a'
  },
  itemIcon: { fontSize: 24, marginRight: 12 },
  itemTitle: { color: '#fff', fontSize: 14, fontWeight: '600', marginBottom: 2 },
  itemMeta: { color: '#666', fontSize: 12 },
  removeBtn: {
    backgroundColor: '#2d1b1b', borderRadius: 6,
    paddingHorizontal: 10, paddingVertical: 6, marginLeft: 8
  },
  removeBtnText: { color: '#ff4444', fontSize: 13, fontWeight: '700' },
})