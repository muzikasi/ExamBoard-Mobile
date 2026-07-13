import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import { useAuth } from '../context/AuthContext.js'
import { updateProfile } from '../api/index.js'

const grades = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'University']

export default function EditProfileScreen({ navigation }) {
  const { user, token, login } = useAuth()
  const [name, setName] = useState(user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`.trim())
  const [grade, setGrade] = useState(user?.grade || 'Grade 9')
  const [photo, setPhoto] = useState(null)
  const [photoUri, setPhotoUri] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (user?.photo) {
      setPhotoUri(typeof user.photo === 'string' ? user.photo : user.photo?.url)
    } else if (user?.avatar) {
      setPhotoUri(typeof user.avatar === 'string' ? user.avatar : user.avatar?.url)
    }
  }, [user])

  const pickPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (!permission.granted) {
      setError('Permission is required to choose a profile photo.')
      return
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
      allowsEditing: true,
      aspect: [1, 1],
    })

    if (!result.canceled && result.assets?.length > 0) {
      const asset = result.assets[0]
      setPhotoUri(asset.uri)
      setPhoto({ uri: asset.uri, name: `profile-${Date.now()}.jpg`, type: 'image/jpeg' })
    }
  }

  const handleSave = async () => {
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const formData = new FormData()
      formData.append('name', name || '')
      formData.append('grade', grade)
      if (photo) {
        formData.append('photo', {
          uri: photo.uri,
          name: photo.name,
          type: photo.type,
        })
      }

      const response = await updateProfile(formData)
      const updatedUser = response.data || response || {}
      await login(updatedUser, token)
      setMessage('Profile updated successfully.')
      navigation.goBack()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update profile.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.header}>Edit Profile</Text>

        <TouchableOpacity style={styles.photoBox} onPress={pickPhoto}>
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.photo} />
          ) : (
            <Text style={styles.photoPlaceholder}>Tap to choose photo</Text>
          )}
        </TouchableOpacity>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Your full name"
            placeholderTextColor="#666"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Grade</Text>
          <View style={styles.gradeRow}>
            {grades.map((item) => (
              <TouchableOpacity
                key={item}
                style={[styles.gradeChip, grade === item && styles.gradeChipActive]}
                onPress={() => setGrade(item)}
              >
                <Text style={[styles.gradeText, grade === item && styles.gradeTextActive]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}
        {message ? <Text style={styles.success}>{message}</Text> : null}

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnText}>Save changes</Text>}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070711' },
  content: { padding: 24, paddingBottom: 40 },
  header: { color: '#fff', fontSize: 26, fontWeight: '800', marginBottom: 24 },
  photoBox: {
    width: 128, height: 128, borderRadius: 24,
    backgroundColor: '#12122b', justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: '#222244', marginBottom: 24,
  },
  photo: { width: 128, height: 128, borderRadius: 24 },
  photoPlaceholder: { color: '#9aa0b8', textAlign: 'center' },
  fieldGroup: { marginBottom: 18 },
  label: { color: '#9aa0b8', fontSize: 13, marginBottom: 8 },
  input: {
    backgroundColor: '#12122b', borderRadius: 14, padding: 14,
    color: '#fff', fontSize: 15, borderWidth: 1, borderColor: '#222244'
  },
  gradeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  gradeChip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 22, backgroundColor: '#12122b', borderWidth: 1, borderColor: '#222244', marginRight: 10, marginBottom: 10 },
  gradeChipActive: { backgroundColor: '#4a6cf7', borderColor: '#4a6cf7' },
  gradeText: { color: '#c2c8de' },
  gradeTextActive: { color: '#fff', fontWeight: '700' },
  saveBtn: { backgroundColor: '#4a6cf7', borderRadius: 16, padding: 16, alignItems: 'center', marginTop: 10 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  error: { color: '#ff7b7b', marginTop: 10 },
  success: { color: '#7ad48a', marginTop: 10 },
})
