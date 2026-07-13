import { useEffect, useRef, useState } from 'react'
import {
  Animated,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { registerUser } from '../api/auth.js'

const normalizeMessage = (value) => {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.join(', ')
  if (value && typeof value === 'object') {
    return value.message || value.error || JSON.stringify(value)
  }
  return ''
}

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const floatAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -6, duration: 1400, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 6, duration: 1400, useNativeDriver: true }),
      ])
    )

    loop.start()
    return () => loop.stop()
  }, [floatAnim])

  const handleRegister = async () => {
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const data = await registerUser({ name, email, password })
      setSuccess(normalizeMessage(data.message || 'Account created successfully'))
      await AsyncStorage.setItem('pendingEmail', email)
      setTimeout(() => navigation.navigate('VerifyEmail'), 2000)
    } catch (err) {
      setError(normalizeMessage(err.response?.data?.message || err.response?.data || 'Something went wrong'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#070711" />
      <Animated.View style={[styles.glow, styles.glowOne, { transform: [{ translateY: floatAnim }] }]} />
      <Animated.View style={[styles.glow, styles.glowTwo, { transform: [{ translateY: floatAnim }] }]} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.heroWrap}>
            <Text style={styles.logo}>📝 ExamBoard</Text>
            <Text style={styles.title}>Create account</Text>
            <Text style={styles.sub}>Join the study community and start sharing quality resources.</Text>
          </View>

          <Animated.View style={[styles.card, { transform: [{ translateY: floatAnim }] }]}> 
            {error ? <Text style={styles.error}>{error}</Text> : null}
            {success ? <Text style={styles.successMsg}>{success}</Text> : null}

            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Your name"
              placeholderTextColor="#5e6688"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="your@email.com"
              placeholderTextColor="#5e6688"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#5e6688"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <TouchableOpacity style={styles.btn} onPress={handleRegister} disabled={loading}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Register</Text>}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.link}>
                Already have an account? <Text style={styles.linkBlue}>Login</Text>
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070711' },
  flex: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  heroWrap: { marginBottom: 18 },
  logo: { fontSize: 28, fontWeight: '800', color: '#4a6cf7', textAlign: 'center', marginBottom: 12 },
  title: { fontSize: 24, fontWeight: '700', color: '#fff', textAlign: 'center', marginBottom: 8 },
  sub: { fontSize: 14, color: '#9aa0b8', textAlign: 'center', lineHeight: 20 },
  glow: { position: 'absolute', borderRadius: 999, opacity: 0.55 },
  glowOne: { width: 220, height: 220, backgroundColor: '#4a6cf7', top: -70, left: -40 },
  glowTwo: { width: 260, height: 260, backgroundColor: '#7c3aed', bottom: -80, right: -60 },
  card: {
    backgroundColor: 'rgba(17, 17, 33, 0.95)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    shadowColor: '#4a6cf7',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 8,
  },
  error: { backgroundColor: '#2d1b1b', color: '#ff4444', padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 14 },
  successMsg: { backgroundColor: '#1b2d1b', color: '#44ff44', padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 14 },
  label: { color: '#9aa0b8', fontSize: 13, marginBottom: 6 },
  input: {
    backgroundColor: '#12122b',
    borderWidth: 1,
    borderColor: '#2a2a4a',
    borderRadius: 10,
    padding: 12,
    color: '#fff',
    fontSize: 14,
    marginBottom: 16,
  },
  btn: {
    backgroundColor: '#4a6cf7',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  link: { color: '#9aa0b8', fontSize: 13, textAlign: 'center' },
  linkBlue: { color: '#4a6cf7' },
})