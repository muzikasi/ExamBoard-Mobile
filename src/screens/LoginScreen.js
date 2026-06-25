import { useState } from 'react'
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, KeyboardAvoidingView,
  Platform, ScrollView
} from 'react-native'
import { loginUser } from '../api/auth.js'
import { useAuth } from '../context/AuthContext.js'

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()

  const handleLogin = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await loginUser({ email, password })
      await login(data, data.token)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.logo}>📝 ExamBoard</Text>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.sub}>Login to access your study materials</Text>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="your@email.com"
          placeholderTextColor="#555"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          placeholderTextColor="#555"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.btn}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.btnText}>Login</Text>
          }
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.link}>
            Don't have an account? <Text style={styles.linkBlue}>Register</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1e' },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  logo: { fontSize: 28, fontWeight: '800', color: '#4a6cf7', textAlign: 'center', marginBottom: 32 },
  title: { fontSize: 24, fontWeight: '700', color: '#fff', marginBottom: 6 },
  sub: { fontSize: 14, color: '#888', marginBottom: 24 },
  error: { backgroundColor: '#2d1b1b', color: '#ff4444', padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 14 },
  label: { color: '#888', fontSize: 13, marginBottom: 6 },
  input: {
    backgroundColor: '#1e1e3a',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    fontSize: 14,
    marginBottom: 16
  },
  btn: {
    backgroundColor: '#4a6cf7',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8
  },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  link: { color: '#888', fontSize: 13, textAlign: 'center' },
  linkBlue: { color: '#4a6cf7' }
})