import { useState, useEffect } from 'react'
import { Image, View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'
import { useAuth } from '../context/AuthContext.js'

const resolveAvatar = (user) => {
  if (!user) return null
  if (typeof user.photo === 'string') return user.photo
  if (user.photo?.url) return user.photo.url
  if (typeof user.avatar === 'string') return user.avatar
  if (user.avatar?.url) return user.avatar.url
  if (typeof user.photoUrl === 'string') return user.photoUrl
  if (typeof user.avatarUrl === 'string') return user.avatarUrl
  return null
}

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useAuth()
  const [avatarUrl, setAvatarUrl] = useState(null)
  const uploadCount = user?.uploads?.length || user?.materials?.length || 0

  useEffect(() => {
    setAvatarUrl(resolveAvatar(user))
  }, [user])

  const displayName = user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`.trim()

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.header}>👤 Profile</Text>

      {/* Avatar card */}
      <View style={styles.avatarCard}>
        <View style={styles.avatar}>
          {avatarUrl ? (
            <Image source={{ uri: avatarUrl }} style={styles.avatarImage} />
          ) : (
            <Text style={styles.avatarText}>{displayName?.charAt(0)?.toUpperCase() || 'A'}</Text>
          )}
        </View>
        <Text style={styles.name}>{displayName || 'Student'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>{user?.role || 'student'}</Text>
        </View>
        <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('EditProfile')}>
          <Text style={styles.editButtonText}>Edit profile</Text>
        </TouchableOpacity>
      </View>

      {/* Info card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Account Info</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Full Name</Text>
          <Text style={styles.infoValue}>{displayName}</Text>
        </View>
        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>{user?.email}</Text>
        </View>
        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Role</Text>
          <Text style={styles.infoValue}>{user?.role || 'student'}</Text>
        </View>
        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Status</Text>
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>✓ Verified</Text>
          </View>
        </View>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.cardTitle}>Usage</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Uploaded materials</Text>
          <Text style={styles.infoValue}>{uploadCount}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Bookmarks</Text>
          <Text style={styles.infoValue}>{user?.bookmarks?.length ?? '—'}</Text>
        </View>
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1e' },
  header: { fontSize: 22, fontWeight: '700', color: '#fff', padding: 20, paddingTop: 56 },
  avatarCard: {
    alignItems: 'center', backgroundColor: '#1a1a2e',
    marginHorizontal: 20, borderRadius: 16, padding: 28,
    borderWidth: 1, borderColor: '#2a2a4a', marginBottom: 16
  },
  avatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: '#4a6cf7', justifyContent: 'center',
    alignItems: 'center', marginBottom: 14
  },
  avatarText: { color: '#fff', fontSize: 32, fontWeight: '700' },
  name: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 4 },
  email: { color: '#888', fontSize: 14, marginBottom: 12 },
  roleBadge: {
    backgroundColor: '#2a2a4a', borderRadius: 20,
    paddingHorizontal: 16, paddingVertical: 6,
    borderWidth: 1, borderColor: '#4a6cf7'
  },
  roleText: { color: '#4a6cf7', fontSize: 13, fontWeight: '600', textTransform: 'capitalize' },
  editButton: {
    marginTop: 16,
    backgroundColor: '#4a6cf7',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderWidth: 1,
    borderColor: '#6d87ff',
    shadowColor: '#4a6cf7',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  editButtonText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  card: {
    backgroundColor: '#1a1a2e', marginHorizontal: 20,
    borderRadius: 16, padding: 18, borderWidth: 1,
    borderColor: '#2a2a4a', marginBottom: 16
  },
  cardTitle: { color: '#fff', fontSize: 15, fontWeight: '700', marginBottom: 16 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, flexWrap: 'wrap' },
  infoLabel: { color: '#888', fontSize: 13, flex: 0.45 },
  infoValue: { color: '#fff', fontSize: 13, fontWeight: '500', flex: 0.55, textAlign: 'right' },
  divider: { height: 1, backgroundColor: '#2a2a4a' },
  verifiedBadge: {
    backgroundColor: '#1b2d1b', borderRadius: 6,
    paddingHorizontal: 10, paddingVertical: 4
  },
  verifiedText: { color: '#44bb44', fontSize: 12, fontWeight: '600' },
  logoutBtn: {
    marginHorizontal: 20, backgroundColor: '#2d1b1b',
    borderRadius: 10, padding: 16, alignItems: 'center',
    borderWidth: 1, borderColor: '#ff4444'
  },
  logoutText: { color: '#ff4444', fontSize: 16, fontWeight: '700' },
})