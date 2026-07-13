import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

const features = [
  { title: 'Study Materials', subtitle: 'Browse notes and books by subject', screen: 'Books', emoji: '📚' },
  { title: 'Practice Tests', subtitle: 'Take quick exam-style quizzes', screen: 'ExamPractice', emoji: '✏️' },
  { title: 'Summary Notes', subtitle: 'Review concise summaries fast', screen: 'Summary', emoji: '📝' },
  { title: 'Study Tips', subtitle: 'Get smart exam strategies', screen: 'StudyTips', emoji: '💡' },
  { title: 'Books Library', subtitle: 'Open curriculum books directly', screen: 'Books', emoji: '📖' },
]

export default function HomeScreen() {
  const navigation = useNavigation()

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.hero}>
        <Text style={styles.brand}>ExamBoard</Text>
        <Text style={styles.title}>All your exam prep in one place</Text>
        <Text style={styles.subtitle}>Practice questions, books, summaries, and study tips built for fast mobile revision.</Text>
      </View>

      <View style={styles.grid}>
        {features.map((feature) => (
          <TouchableOpacity
            key={feature.title}
            style={styles.card}
            onPress={() => navigation.navigate(feature.screen)}
          >
            <Text style={styles.cardIcon}>{feature.emoji}</Text>
            <Text style={styles.cardTitle}>{feature.title}</Text>
            <Text style={styles.cardSubtitle}>{feature.subtitle}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerTitle}>Mobile-first exam experience</Text>
        <Text style={styles.footerText}>Swipe through the app menu and jump into the content that matters most to your revision plan.</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070711' },
  hero: { padding: 24, paddingTop: 36 },
  brand: { color: '#4a6cf7', fontSize: 18, fontWeight: '800', marginBottom: 12 },
  title: { color: '#fff', fontSize: 28, fontWeight: '800', lineHeight: 36, marginBottom: 12 },
  subtitle: { color: '#9aa0b8', fontSize: 15, lineHeight: 22 },
  grid: { paddingHorizontal: 20, marginTop: 16 },
  card: { backgroundColor: '#12122b', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: '#222244', marginBottom: 14 },
  cardIcon: { fontSize: 24, marginBottom: 12 },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: '800', marginBottom: 6 },
  cardSubtitle: { color: '#9aa0b8', fontSize: 14, lineHeight: 20 },
  footer: { paddingHorizontal: 24, marginTop: 24 },
  footerTitle: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 8 },
  footerText: { color: '#9aa0b8', fontSize: 14, lineHeight: 20 },
}) 
