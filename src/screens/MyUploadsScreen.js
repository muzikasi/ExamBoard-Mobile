import { useState, useEffect } from 'react'
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert
} from 'react-native'
import { getMaterials, deleteMaterial } from '../api/materials.js'
import { useAuth } from '../context/AuthContext.js'
import { useNavigation } from '@react-navigation/native'
import { asText } from '../utils/text.js'

export default function MyUploadsScreen() {
  const [materials, setMaterials] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const navigation = useNavigation()

  useEffect(() => {
    if (user?._id) {
      fetchMyUploads()
    }
  }, [user])

  const fetchMyUploads = async () => {
    try {
      setLoading(true)
      const data = await getMaterials()
      const list = Array.isArray(data) ? data : []
      const mine = list.filter((m) => m.uploadedBy?._id === user?._id)
      setMaterials(mine)
    } catch (error) {
      console.error('Error fetching uploads:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = (id) => {
    Alert.alert('Delete Material', 'Are you sure you want to delete this?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive',
        onPress: async () => {
          try {
            await deleteMaterial(id)
            setMaterials(prev => prev.filter(m => m._id !== id))
          } catch (error) {
            console.error('Error deleting:', error)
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
      <View style={styles.headerRow}>
        <Text style={styles.header}>📤 My Uploads</Text>
        <TouchableOpacity
          style={styles.uploadBtn}
          onPress={() => navigation.navigate('Upload')}
        >
          <Text style={styles.uploadBtnText}>+ Upload</Text>
        </TouchableOpacity>
      </View>

      {materials.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyIcon}>📤</Text>
          <Text style={styles.emptyTitle}>No uploads yet</Text>
          <Text style={styles.emptySub}>Share your study materials with other students</Text>
          <TouchableOpacity
            style={styles.uploadBtn}
            onPress={() => navigation.navigate('Upload')}
          >
            <Text style={styles.uploadBtnText}>Upload your first material</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={materials}
          keyExtractor={item => item._id}
          contentContainerStyle={{ paddingBottom: 24 }}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.itemIcon}>
                {item.fileType === 'pdf' ? '📄' : '🖼️'}
              </Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{asText(item.title, 'Untitled material')}</Text>
                <Text style={styles.itemMeta}>
                  {asText(item.subject, 'General')} · {typeof item.year === 'string' ? item.year : item.year?.ec || item.year?.gc ? `EC ${item.year.ec || item.year.gc || 'N/A'}` : 'Unknown'} · ▲ {asText(item.upvotes?.length || 0, '0')} upvotes
                </Text>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.viewBtn}
                  onPress={() => navigation.navigate('MaterialDetail', { id: item._id })}
                >
                  <Text style={styles.viewBtnText}>View</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => handleDelete(item._id)}
                >
                  <Text style={styles.deleteBtnText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1e' },
  centered: { flex: 1, backgroundColor: '#0f0f1e', justifyContent: 'center', alignItems: 'center' },
  headerRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', padding: 20, paddingTop: 56
  },
  header: { fontSize: 22, fontWeight: '700', color: '#fff' },
  uploadBtn: {
    backgroundColor: '#4a6cf7', borderRadius: 8,
    paddingHorizontal: 14, paddingVertical: 8
  },
  uploadBtnText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  emptyBox: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  emptyIcon: { fontSize: 48, marginBottom: 16 },
  emptyTitle: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 8 },
  emptySub: { color: '#888', fontSize: 14, textAlign: 'center', marginBottom: 24 },
  item: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a2e',
    marginHorizontal: 20, marginBottom: 10, borderRadius: 10,
    padding: 14, borderWidth: 1, borderColor: '#2a2a4a'
  },
  itemIcon: { fontSize: 24, marginRight: 12 },
  itemTitle: { color: '#fff', fontSize: 14, fontWeight: '600', marginBottom: 2 },
  itemMeta: { color: '#666', fontSize: 12 },
  actions: { flexDirection: 'column', gap: 6, marginLeft: 8 },
  viewBtn: {
    backgroundColor: '#1e1e3a', borderRadius: 6, borderWidth: 1,
    borderColor: '#4a6cf7', paddingHorizontal: 10, paddingVertical: 5
  },
  viewBtnText: { color: '#4a6cf7', fontSize: 12, fontWeight: '600' },
  deleteBtn: {
    backgroundColor: '#2d1b1b', borderRadius: 6,
    paddingHorizontal: 10, paddingVertical: 5
  },
  deleteBtnText: { color: '#ff4444', fontSize: 12, fontWeight: '600' },
})