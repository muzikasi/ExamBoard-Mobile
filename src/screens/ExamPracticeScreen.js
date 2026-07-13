import { useEffect, useMemo, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { getExamQuestions, getPracticeSets } from '../api/index.js'
import { asText } from '../utils/text.js'

const subjects = [
  { icon: '📐', name: 'Mathematics' },
  { icon: '⚛️', name: 'Physics' },
  { icon: '📚', name: 'English' },
  { icon: '🌍', name: 'History' },
  { icon: '🧪', name: 'Chemistry' },
  { icon: '📊', name: 'Economics' },
  { icon: '🧬', name: 'Biology' },
  { icon: '⚖️', name: 'Civics' },
  { icon: '🧠', name: 'Aptitude' },
]

const grades = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'University']

const shuffleArray = (array) => {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

const shuffleQuestionOptions = (question) => {
  const optionsWithIndex = question.options.map((option, index) => ({ option, originalIndex: index }))
  const shuffledOptions = shuffleArray(optionsWithIndex)
  const newCorrect = shuffledOptions.findIndex((item) => item.originalIndex === question.correct)
  return {
    ...question,
    options: shuffledOptions.map((item) => item.option),
    correct: newCorrect >= 0 ? newCorrect : question.correct,
  }
}

const normalizeQuestions = (questions) => {
  return questions.map((item, index) => {
    const options = Array.isArray(item.options)
      ? item.options.map((option) => asText(option))
      : String(item.options || '')
          .split(',')
          .map((opt) => opt.trim())
          .filter(Boolean)

    const rawAnswer = item.correct ?? item.answer
    const correctIndex = typeof rawAnswer === 'number'
      ? rawAnswer
      : typeof rawAnswer === 'string'
        ? options.findIndex((opt) => opt.toLowerCase() === rawAnswer.trim().toLowerCase())
        : -1

    return {
      id: item._id || index + 1,
      question: asText(item.question, 'Untitled question'),
      options: options.length ? options : ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
      correct: correctIndex >= 0 ? correctIndex : 0,
      explanation: asText(item.explanation || item.explanations || 'No explanation available.'),
    }
  })
}

export default function ExamPracticeScreen() {
  const navigation = useNavigation()
  const [stage, setStage] = useState('subject')
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [selectedGrade, setSelectedGrade] = useState(null)
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [score, setScore] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const currentQuestion = questions[currentIndex]
  const currentAnswer = currentQuestion ? answers.find((item) => item.questionId === currentQuestion.id) : null

  const resultSummary = useMemo(() => {
    if (!questions.length) return { emoji: '📝', title: 'Ready to practice', text: 'Pick a subject and grade to begin.', rank: 'Beginner' }
    const percent = questions.length ? Math.round((score / questions.length) * 100) : 0
    if (percent <= 30) return { emoji: '😞', title: 'Needs more practice', text: 'Review the material and try again.', rank: 'Starter' }
    if (percent <= 60) return { emoji: '🙂', title: 'Good effort', text: 'Keep going; your score will improve.', rank: 'Improving' }
    if (percent <= 80) return { emoji: '😄', title: 'Great job', text: 'You are close to mastery — well done.', rank: 'Advanced' }
    return { emoji: '🤩', title: 'Excellent work', text: 'You have a strong exam-ready grasp.', rank: 'Master' }
  }, [score, questions.length])

  useEffect(() => {
    if (stage === 'quiz') {
      setError('')
    }
  }, [stage])

  const buildQuestions = (rawQuestions, rawPracticeSets) => {
    const practiceQuestions = Array.isArray(rawPracticeSets) ? rawPracticeSets : []
    const examQuestions = Array.isArray(rawQuestions) ? rawQuestions : []
    const source = [...practiceQuestions, ...examQuestions]
    const deduped = source.filter((item, index, self) => self.findIndex((other) => asText(other.question) === asText(item.question)) === index)
    return shuffleArray(deduped.map((item, index) => normalizeQuestions([item])[0]))
  }

  const handleStart = async () => {
    if (!selectedSubject || !selectedGrade) {
      setError('Please pick a subject and a grade.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const [questionsData, practiceSets] = await Promise.all([
        getExamQuestions({ subject: selectedSubject, grade: selectedGrade }),
        getPracticeSets({ subject: selectedSubject, grade: selectedGrade }),
      ])
      const matchingSet = Array.isArray(practiceSets)
        ? practiceSets.find((set) => set.subject === selectedSubject && String(set.grade).toLowerCase() === String(selectedGrade).toLowerCase())
        : null
      const practiceQuestions = matchingSet?.questions || []
      const prepared = buildQuestions(questionsData, practiceQuestions)
      if (!prepared.length) {
        setError('No questions were found for this selection.')
        return
      }
      setQuestions(prepared)
      setStage('quiz')
      setCurrentIndex(0)
      setScore(0)
      setAnswers([])
    } catch (err) {
      setError('Unable to load questions right now.')
    } finally {
      setLoading(false)
    }
  }

  const handleSelectAnswer = (optionIndex) => {
    if (!currentQuestion) return
    const existing = answers.find((item) => item.questionId === currentQuestion.id)
    const correct = optionIndex === currentQuestion.correct
    let nextScore = score
    if (existing) {
      if (existing.selected !== currentQuestion.correct && correct) nextScore += 1
      if (existing.selected === currentQuestion.correct && !correct) nextScore -= 1
      setAnswers((prev) => prev.map((item) => item.questionId === currentQuestion.id ? { ...item, selected: optionIndex } : item))
    } else {
      setAnswers((prev) => [...prev, { questionId: currentQuestion.id, selected: optionIndex }])
      if (correct) nextScore += 1
    }
    setScore(nextScore)
  }

  const handleNext = () => {
    if (!currentQuestion) return
    const answer = answers.find((item) => item.questionId === currentQuestion.id)
    if (!answer) {
      setError('Please choose an answer before continuing.')
      return
    }
    setError('')
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      setStage('results')
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1)
  }

  const handleRetry = () => {
    setStage('subject')
    setSelectedSubject(null)
    setSelectedGrade(null)
    setQuestions([])
    setCurrentIndex(0)
    setAnswers([])
    setScore(0)
    setError('')
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.hero}>
        <Text style={styles.title}>Exam Practice</Text>
        <Text style={styles.subtitle}>Choose a subject and challenge yourself with quick review quizzes.</Text>
      </View>

      {stage === 'subject' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Select subject</Text>
          <View style={styles.grid}>
            {subjects.map((subject) => (
              <TouchableOpacity
                key={subject.name}
                style={[styles.card, selectedSubject === subject.name && styles.cardActive]}
                onPress={() => setSelectedSubject(subject.name)}
              >
                <Text style={styles.cardIcon}>{subject.icon}</Text>
                <Text style={styles.cardTitle}>{subject.name}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionTitle}>2. Choose grade</Text>
          <View style={styles.rowWrap}>
            {grades.map((grade) => (
              <TouchableOpacity
                key={grade}
                style={[styles.chip, selectedGrade === grade && styles.chipActive]}
                onPress={() => setSelectedGrade(grade)}
              >
                <Text style={[styles.chipText, selectedGrade === grade && styles.chipTextActive]}>{grade}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TouchableOpacity style={styles.primaryBtn} onPress={handleStart} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryBtnText}>Start Practice</Text>}
          </TouchableOpacity>
        </View>
      )}

      {stage === 'quiz' && currentQuestion && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Question {currentIndex + 1} of {questions.length}</Text>
          <View style={styles.quizCard}>
            <Text style={styles.quizQuestion}>{currentQuestion.question}</Text>
            {currentQuestion.options.map((option, index) => {
              const selected = currentAnswer?.selected === index
              return (
                <TouchableOpacity
                  key={`${currentQuestion.id}-${index}`}
                  style={[
                    styles.option,
                    selected && styles.optionSelected,
                  ]}
                  onPress={() => handleSelectAnswer(index)}
                >
                  <Text style={styles.optionText}>{option}</Text>
                </TouchableOpacity>
              )
            })}
          </View>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.buttonWrapper, styles.secondaryBtn]} onPress={handlePrev} disabled={currentIndex === 0}>
              <Text style={styles.secondaryBtnText}>Previous</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.buttonWrapper, styles.primaryBtn, styles.buttonSpacing, !currentAnswer && styles.buttonDisabled]}
              onPress={handleNext}
              disabled={!currentAnswer}
            >
              <Text style={styles.primaryBtnText}>{currentIndex === questions.length - 1 ? 'Finish' : 'Next'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {stage === 'results' && (
        <View style={styles.section}>
          <Text style={styles.resultEmoji}>{resultSummary.emoji}</Text>
          <Text style={styles.resultTitle}>{resultSummary.title}</Text>
          <Text style={styles.resultText}>{resultSummary.text}</Text>
          <View style={styles.resultStats}>
            <Text style={styles.resultStat}>Score: {score}/{questions.length}</Text>
            <Text style={styles.resultStat}>Rank: {resultSummary.rank}</Text>
          </View>
          <FlatList
            data={questions}
            keyExtractor={(item, index) => item.id ? String(item.id) : String(index)}
            contentContainerStyle={{ paddingBottom: 40 }}
            style={styles.resultsList}
            renderItem={({ item, index }) => {
              const answer = answers.find((a) => a.questionId === item.id)
              const selectedText = item.options[answer?.selected] || 'No answer'
              return (
                <View style={styles.reviewCard}>
                  <Text style={styles.reviewQuestion}>{index + 1}. {item.question}</Text>
                  <Text style={styles.reviewMeta}>Your answer: {selectedText}</Text>
                  <Text style={styles.reviewMeta}>Correct answer: {item.options[item.correct]}</Text>
                  <Text style={styles.reviewExplanation}>{item.explanation}</Text>
                </View>
              )
            }}
          />
          <TouchableOpacity style={styles.primaryBtn} onPress={handleRetry}>
            <Text style={styles.primaryBtnText}>Try another quiz</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070711' },
  hero: { padding: 24 },
  title: { color: '#fff', fontSize: 26, fontWeight: '800', marginBottom: 8 },
  subtitle: { color: '#9aa0b8', fontSize: 15, lineHeight: 22 },
  section: { paddingHorizontal: 24, paddingTop: 16 },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: '700', marginBottom: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  card: {
    width: '48%', backgroundColor: '#12122b', borderRadius: 16,
    padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#222244'
  },
  cardActive: { borderColor: '#4a6cf7', backgroundColor: '#1b1b3c' },
  cardIcon: { fontSize: 28, marginBottom: 10 },
  cardTitle: { color: '#fff', fontSize: 14, fontWeight: '700' },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  chip: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 22, backgroundColor: '#12122b', borderWidth: 1, borderColor: '#2b2b4a' },
  chipActive: { backgroundColor: '#4a6cf7', borderColor: '#4a6cf7' },
  chipText: { color: '#c2c8de' },
  chipTextActive: { color: '#fff', fontWeight: '700' },
  primaryBtn: { backgroundColor: '#4a6cf7', borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 12 },
  primaryBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  secondaryBtn: { borderWidth: 1, borderColor: '#4a6cf7', borderRadius: 14, paddingVertical: 14, paddingHorizontal: 22, alignItems: 'center' },
  secondaryBtnText: { color: '#4a6cf7', fontWeight: '700' },
  error: { color: '#ff7777', marginTop: 10 },
  quizCard: { backgroundColor: '#12122b', borderRadius: 20, padding: 18, borderWidth: 1, borderColor: '#222244', marginBottom: 18 },
  quizQuestion: { color: '#fff', fontSize: 17, fontWeight: '700', marginBottom: 16 },
  option: { backgroundColor: '#101023', borderRadius: 14, borderWidth: 1, borderColor: '#222244', padding: 14, marginBottom: 10 },
  optionSelected: { borderColor: '#4a6cf7' },
  optionCorrect: { backgroundColor: '#1a3a1d', borderColor: '#2d8b56' },
  optionWrong: { backgroundColor: '#3a1c1c', borderColor: '#c33f3f' },
  optionText: { color: '#eef0ff' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  buttonWrapper: { flex: 1 },
  buttonSpacing: { marginLeft: 10 },
  buttonDisabled: { opacity: 0.5 },
  resultEmoji: { fontSize: 56, textAlign: 'center', marginVertical: 14 },
  resultTitle: { color: '#fff', fontSize: 24, fontWeight: '800', textAlign: 'center' },
  resultsList: { maxHeight: '65%' },
  resultText: { color: '#9aa0b8', fontSize: 15, textAlign: 'center', marginTop: 8, marginBottom: 18 },
  resultStats: { backgroundColor: '#12122b', borderRadius: 18, padding: 18, borderWidth: 1, borderColor: '#222244', marginBottom: 18 },
  resultStat: { color: '#c2c8de', fontSize: 14, marginBottom: 6 },
  reviewCard: { backgroundColor: '#12122b', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#222244', marginBottom: 12 },
  reviewQuestion: { color: '#fff', fontSize: 15, fontWeight: '600', marginBottom: 8 },
  reviewMeta: { color: '#9aa0b8', fontSize: 13, marginBottom: 4 },
  reviewExplanation: { color: '#c2c8de', fontSize: 13 },
})