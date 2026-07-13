import { useState, useEffect } from 'react'
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, ScrollView
} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { verifyOTP, resendOTPCode } from '../api/auth.js'

const normalizeMessage = (value) => {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.join(', ')
  if (value && typeof value === 'object') {
    return value.message || value.error || JSON.stringify(value)
  }
  return ''
}

export default function VerifyEmailScreen({ navigation }) {
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [resendSuccess, setResendSuccess] = useState('')
  const [resendCountdown, setResendCountdown] = useState(60)

  useEffect(() => {
    loadEmail()
    startResendCountdown()
  }, [])

  const loadEmail = async () => {
    const pendingEmail = await AsyncStorage.getItem('pendingEmail')
    if (pendingEmail) setEmail(pendingEmail)
  }

  const startResendCountdown = () => {
    const timer = setInterval(() => {
      setResendCountdown(prev => {
        if (prev <= 1) { clearInterval(timer); return 0 }
        return prev - 1
      })
    }, 1000)
  }

  const handleVerify = async () => {
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const data = await verifyOTP({ email, otp })
      setSuccess(normalizeMessage(data.message || 'Email verified successfully'))
      await AsyncStorage.removeItem('pendingEmail')
      setTimeout(() => navigation.navigate('Login'), 2000)
    } catch (err) {
      setError(normalizeMessage(err.response?.data?.message || err.response?.data || 'Something went wrong'))
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    setResendLoading(true)
    setResendSuccess('')
    setError('')
    try {
      const data = await resendOTPCode({ email })
      setResendSuccess(normalizeMessage(data.message || 'OTP resent successfully'))
      setResendCountdown(60)
      startResendCountdown()
    } catch (err) {
      setError(normalizeMessage(err.response?.data?.message || err.response?.data || 'Something went wrong'))
    } finally {
      setResendLoading(false)
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.icon}>📧</Text>
      <Text style={styles.title}>Verify Your Email</Text>
      <Text style={styles.sub}>
        Enter the OTP code we sent to{' '}
        <Text style={{ color: '#4a6cf7' }}>{email}</Text>
      </Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {success ? <Text style={styles.successMsg}>{success}</Text> : null}
      {resendSuccess ? <Text style={styles.successMsg}>{resendSuccess}</Text> : null}

      <Text style={styles.label}>OTP Code</Text>
      <TextInput
        style={styles.otpInput}
        placeholder="000000"
        placeholderTextColor="#555"
        value={otp}
        onChangeText={setOtp}
        keyboardType="number-pad"
        maxLength={6}
      />

      <TouchableOpacity
        style={styles.btn}
        onPress={handleVerify}
        disabled={loading}
      >
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.btnText}>Verify Email</Text>
        }
      </TouchableOpacity>

      <View style={styles.resendContainer}>
        {resendCountdown > 0 ? (
          <Text style={styles.resendCountdown}>
            Resend code in <Text style={{ color: '#4a6cf7' }}>{resendCountdown}s</Text>
          </Text>
        ) : (
          <TouchableOpacity onPress={handleResend} disabled={resendLoading}>
            <Text style={styles.resendBtn}>
              {resendLoading ? 'Sending...' : '🔄 Resend OTP'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>
          Wrong email? <Text style={styles.linkBlue}>Register again</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#0f0f1e', padding: 24, justifyContent: 'center' },
  icon: { fontSize: 48, textAlign: 'center', marginBottom: 16 },
  title: { fontSize: 24, fontWeight: '700', color: '#fff', marginBottom: 6, textAlign: 'center' },
  sub: { fontSize: 14, color: '#888', marginBottom: 24, textAlign: 'center' },
  error: { backgroundColor: '#2d1b1b', color: '#ff4444', padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 14 },
  successMsg: { backgroundColor: '#1b2d1b', color: '#44ff44', padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 14 },
  label: { color: '#888', fontSize: 13, marginBottom: 6 },
  otpInput: {
    backgroundColor: '#1e1e3a',
    borderWidth: 1,
    borderColor: '#4a6cf7',
    borderRadius: 8,
    padding: 12,
    color: '#4a6cf7',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 16,
    textAlign: 'center',
    letterSpacing: 8
  },
  btn: {
    backgroundColor: '#4a6cf7',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginBottom: 16
  },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  resendContainer: { alignItems: 'center', marginBottom: 16 },
  resendCountdown: { color: '#888', fontSize: 13 },
  resendBtn: { color: '#4a6cf7', fontSize: 14, textDecorationLine: 'underline' },
  link: { color: '#888', fontSize: 13, textAlign: 'center' },
  linkBlue: { color: '#4a6cf7' }
})