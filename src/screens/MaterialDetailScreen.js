import { useState, useEffect } from 'react'
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, ActivityIndicator, Linking
} from 'react-native'
import { getMaterial, upvoteMaterial } from '../api/materials.js'
import { getBookmarks, addBookmark, removeBookmark } from '../api/bookmarks.js'
import { useAuth } from '../context/AuthContext.js'
import { asText } from '../utils/text.js'

export default function MaterialDetailScreen({ route, navigation }) {
  const { id } = route.params
  const { user } = useAuth()

  const [material, setMaterial] = useState(null)
  const [loading, setLoading] = useState(true)
  const [upvoted, setUpvoted] = useState(false)
  const [upvoteCount, setUpvoteCount] = useState(0)
  const [bookmarked, setBookmarked] = useState(false)
  const [bookmarkLoading, setBookmarkLoading] = useState(false)

  useEffect(() => {
    fetchMaterial()
    checkBookmark()
  }, [id])

  const fetchMaterial = async () => {
    try {
      const data = await getMaterial(id)
      setMaterial(data)
      setUpvoteCount(data.upvotes?.length || 0)
      if (user) setUpvoted(data.upvotes?.includes(user._id))
    } catch (error) {
      console.error('Error fetching material:', error)
    } finally {
      setLoading(false)
    }
  }

  const checkBookmark = async () => {
    try {
      const bookmarks = await getBookmarks()
      setBookmarked(bookmarks.some(b => b.material._id === id))
    } catch (error) {
      console.error('Error checking bookmark:', error)
    }
  }

  const handleUpvote = async () => {
    try {
      const data = await upvoteMaterial(id)
      setUpvoteCount(data.upvotes)
      setUpvoted(data.upvoted)
    } catch (error) {
      console.error('Error upvoting:', error)
    }
  }

  const handleBookmark = async () => {
    setBookmarkLoading(true)
    try {
      if (bookmarked) {
        await removeBookmark(id)
        setBookmarked(false)
      } else {
        await addBookmark(id)
        setBookmarked(true)
      }
    } catch (error) {
      console.error('Error bookmarking:', error)
    } finally {
      setBookmarkLoading(false)
    }
  }

  const handleDownload = () => {
    if (material?.fileUrl) Linking.openURL(material.fileUrl)
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4a6cf7" />
      </View>
    )
  }

  if (!material) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Material not found.</Text>
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>

      {/* Back */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      {/* File preview placeholder */}
      <TouchableOpacity style={styles.previewBox} onPress={handleDownload}>
        <Text style={styles.previewIcon}>{material.fileType === 'pdf' ? '📄' : '🖼️'}</Text>
        <Text style={styles.previewLabel}>Tap to open file</Text>
        <Text style={styles.previewSub}>{material.fileType?.toUpperCase()}</Text>
      </TouchableOpacity>

      {/* Info card */}
      <View style={styles.card}>
        <Text style={styles.title}>{asText(material.title, 'Untitled material')}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Subject</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{asText(material.subject, 'General')}</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Year</Text>
          <Text style={styles.infoValue}>
            {material.year?.ec || material.year?.gc 
              ? `EC: ${material.year.ec || 'N/A'} / GC: ${material.year.gc || 'N/A'}` 
              : 'Unknown'}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Type</Text>
          <Text style={styles.infoValue}>{asText(material.type, 'Unknown')}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>File</Text>
          <Text style={styles.infoValue}>{asText(material.fileType?.toUpperCase?.() || material.fileType, 'Unknown')}</Text>
        </View>

        <View style={styles.divider} />

        {/* Upvote */}
        <TouchableOpacity
          style={[styles.actionBtn, upvoted && styles.actionBtnActive]}
          onPress={handleUpvote}
        >
          <Text style={[styles.actionBtnText, upvoted && styles.actionBtnTextActive]}>
            ▲ {upvoted ? 'Upvoted' : 'Upvote this material'}
          </Text>
        </TouchableOpacity>
        <Text style={styles.upvoteCount}>{upvoteCount} students found this helpful</Text>

        {/* Bookmark */}
        <TouchableOpacity
          style={[styles.actionBtn, bookmarked && styles.bookmarkActive]}
          onPress={handleBookmark}
          disabled={bookmarkLoading}
        >
          <Text style={[styles.actionBtnText, bookmarked && styles.actionBtnTextActive]}>
            {bookmarked ? '🔖 Bookmarked' : '🔖 Bookmark'}
          </Text>
        </TouchableOpacity>

        {/* Download */}
        <TouchableOpacity style={styles.downloadBtn} onPress={handleDownload}>
          <Text style={styles.downloadBtnText}>⬇ Download / Open</Text>
        </TouchableOpacity>
      </View>

      {/* Uploader card */}
      <View style={styles.card}>
        <Text style={styles.uploaderLabel}>Uploaded by</Text>
        <View style={styles.uploaderRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {material.uploadedBy?.name?.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View>
            <Text style={styles.uploaderName}>{asText(material.uploadedBy?.name, 'Unknown uploader')}</Text>
            <Text style={styles.uploaderDate}>
              {asText(material.createdAt ? new Date(material.createdAt).toLocaleDateString() : 'Unknown date', 'Unknown date')}
            </Text>
          </View>
        </View>
      </View>

    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1e' },
  centered: { flex: 1, backgroundColor: '#0f0f1e', justifyContent: 'center', alignItems: 'center' },
  errorText: { color: '#888', fontSize: 16 },
  backBtn: { marginTop: 56, marginHorizontal: 20, marginBottom: 12 },
  backText: { color: '#4a6cf7', fontSize: 15 },
  previewBox: {
    marginHorizontal: 20, backgroundColor: '#1e1e3a', borderRadius: 12,
    padding: 40, alignItems: 'center', borderWidth: 1, borderColor: '#2a2a4a', marginBottom: 16
  },
  previewIcon: { fontSize: 48, marginBottom: 8 },
  previewLabel: { color: '#fff', fontSize: 14, fontWeight: '600' },
  previewSub: { color: '#666', fontSize: 12, marginTop: 4 },
  card: {
    marginHorizontal: 20, backgroundColor: '#1a1a2e', borderRadius: 12,
    padding: 18, borderWidth: 1, borderColor: '#2a2a4a', marginBottom: 16
  },
  title: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 16 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  infoLabel: { color: '#888', fontSize: 13 },
  infoValue: { color: '#fff', fontSize: 13 },
  badge: { backgroundColor: '#2a2a4a', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { color: '#4a6cf7', fontSize: 12, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#2a2a4a', marginVertical: 16 },
  actionBtn: {
    borderWidth: 1, borderColor: '#4a6cf7', borderRadius: 8,
    padding: 12, alignItems: 'center', marginBottom: 8
  },
  actionBtnActive: { backgroundColor: '#4a6cf7' },
  bookmarkActive: { backgroundColor: '#2a2a4a', borderColor: '#4a6cf7' },
  actionBtnText: { color: '#4a6cf7', fontSize: 14, fontWeight: '600' },
  actionBtnTextActive: { color: '#fff' },
  upvoteCount: { color: '#666', fontSize: 12, textAlign: 'center', marginBottom: 8 },
  downloadBtn: {
    backgroundColor: '#4a6cf7', borderRadius: 8,
    padding: 14, alignItems: 'center', marginTop: 4
  },
  downloadBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  uploaderLabel: { color: '#888', fontSize: 12, marginBottom: 12 },
  uploaderRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: '#4a6cf7', justifyContent: 'center', alignItems: 'center'
  },
  avatarText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  uploaderName: { color: '#fff', fontSize: 14, fontWeight: '600' },
  uploaderDate: { color: '#666', fontSize: 12 },
})