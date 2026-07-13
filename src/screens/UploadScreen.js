import { useState } from 'react'
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, ActivityIndicator, Alert
} from 'react-native'
import * as DocumentPicker from 'expo-document-picker'
import { createMaterial } from '../api/materials.js'
import { useNavigation } from '@react-navigation/native'
import * as ImagePicker from 'expo-image-picker'


const subjects = ['Mathematics', 'Physics', 'English', 'History', 'Chemistry', 'Economics']
const types = ['Past exam question', 'Summary notes', 'Study tips']
const years = ['2026', '2025', '2024', '2023', '2022', '2021', '2020']

export default function UploadScreen() {
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [year, setYear] = useState('')
  const [type, setType] = useState('')
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigation = useNavigation()

const pickFile = async () => {
  Alert.alert(
    'Upload File',
    'Choose how to add your file',
    [
      {
        text: '📷 Take Photo',
        onPress: async () => {
          const { status } = await ImagePicker.requestCameraPermissionsAsync()
          if (status !== 'granted') {
            Alert.alert('Permission Denied', 'Camera access is required to take a photo.')
            return
          }
          const result = await ImagePicker.launchCameraAsync({ quality: 1 })
          if (!result.canceled && result.assets?.length > 0) {
            const asset = result.assets[0]
            setFile({
              uri: asset.uri,
              name: asset.fileName || 'photo.jpg',
              mimeType: 'image/jpeg',
            })
          }
        }
      },
      {
        text: '📂 Browse Files',
        onPress: async () => {
          const result = await DocumentPicker.getDocumentAsync({
            type: ['application/pdf', 'image/*'],
            copyToCacheDirectory: true,
            multiple: false,
          })
          if (!result.canceled && result.assets?.length > 0) {
            setFile(result.assets[0])
          }
        }
      },
      { text: 'Cancel', style: 'cancel' }
    ]
  )
}

  const handleUpload = async () => {
    if (!title || !subject || !year || !type || !file) {
      Alert.alert('Missing fields', 'Please fill in all fields and pick a file.')
      return
    }

    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('title', title)
      formData.append('subject', subject)
      formData.append('year', year)
      formData.append('type', type)
      formData.append('file', {
        uri: file.uri,
        name: file.name,
        type: file.mimeType || 'application/octet-stream',
      })

      await createMaterial(formData)
      Alert.alert('Success! 🎉', 'Your material has been uploaded.', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ])
    } catch (error) {
      Alert.alert('Upload failed', error.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.header}>Upload Study Material</Text>

      {/* File picker */}
      <TouchableOpacity style={styles.dropzone} onPress={pickFile}>
        {file ? (
          <>
            <Text style={styles.dropzoneIcon}>✅</Text>
            <Text style={styles.dropzoneName}>{file.name}</Text>
            <Text style={styles.dropzoneSub}>Tap to change file</Text>
          </>
        ) : (
          <>
            <Text style={styles.dropzoneIcon}>⬆️</Text>
            <Text style={styles.dropzoneText}>Tap to pick a file</Text>
            <Text style={styles.dropzoneSub}>PDF or image supported</Text>
          </>
        )}
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Math paper 2 answers"
          placeholderTextColor="#555"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Subject</Text>
        <View style={styles.chipGroup}>
          {subjects.map(s => (
            <TouchableOpacity
              key={s}
              style={[styles.chip, subject === s && styles.chipActive]}
              onPress={() => setSubject(s)}
            >
              <Text style={[styles.chipText, subject === s && styles.chipTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Type</Text>
        <View style={styles.chipGroup}>
          {types.map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.chip, type === t && styles.chipActive]}
              onPress={() => setType(t)}
            >
              <Text style={[styles.chipText, type === t && styles.chipTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Year</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.chipGroup}>
            {years.map(y => (
              <TouchableOpacity
                key={y}
                style={[styles.chip, year === y && styles.chipActive]}
                onPress={() => setYear(y)}
              >
                <Text style={[styles.chipText, year === y && styles.chipTextActive]}>{y}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      <TouchableOpacity
        style={[styles.submitBtn, loading && { opacity: 0.7 }]}
        onPress={handleUpload}
        disabled={loading}
      >
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.submitText}>Upload Material</Text>
        }
      </TouchableOpacity>

    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1e' },
  backBtn: { marginTop: 56, marginHorizontal: 20, marginBottom: 4 },
  backText: { color: '#4a6cf7', fontSize: 15 },
  header: { fontSize: 22, fontWeight: '700', color: '#fff', paddingHorizontal: 20, marginBottom: 20 },
  dropzone: {
    marginHorizontal: 20, backgroundColor: '#1e1e3a', borderRadius: 12,
    borderWidth: 2, borderColor: '#4a6cf7', borderStyle: 'dashed',
    padding: 32, alignItems: 'center', marginBottom: 16
  },
  dropzoneIcon: { fontSize: 36, marginBottom: 8 },
  dropzoneText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  dropzoneName: { color: '#4a6cf7', fontSize: 14, fontWeight: '600', textAlign: 'center' },
  dropzoneSub: { color: '#666', fontSize: 12, marginTop: 4 },
  card: {
    backgroundColor: '#1a1a2e', marginHorizontal: 20,
    borderRadius: 16, padding: 18, borderWidth: 1,
    borderColor: '#2a2a4a', marginBottom: 16
  },
  label: { color: '#888', fontSize: 13, marginBottom: 8, marginTop: 12 },
  input: {
    backgroundColor: '#0f0f1e', borderWidth: 1, borderColor: '#333',
    borderRadius: 8, padding: 12, color: '#fff', fontSize: 14
  },
  chipGroup: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20,
    backgroundColor: '#0f0f1e', borderWidth: 1, borderColor: '#333'
  },
  chipActive: { backgroundColor: '#4a6cf7', borderColor: '#4a6cf7' },
  chipText: { color: '#888', fontSize: 12 },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  submitBtn: {
    marginHorizontal: 20, backgroundColor: '#4a6cf7',
    borderRadius: 10, padding: 16, alignItems: 'center'
  },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '700' },
})