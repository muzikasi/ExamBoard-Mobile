import { useEffect, useRef, useState } from 'react'
import {
  Animated,
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { SafeAreaView } from 'react-native-safe-area-context'

const { width } = Dimensions.get('window')

const slides = [
  {
    key: 'discover',
    icon: '📚',
    title: 'Discover past papers fast',
    subtitle: 'Browse curated notes, past exam questions, and revision materials by subject and year.',
    badge: 'Smart study library',
  },
  {
    key: 'practice',
    icon: '✍️',
    title: 'Practice like a pro',
    subtitle: 'Build confidence with focused exam practice and instant access to useful resources.',
    badge: 'Exam ready',
  },
  {
    key: 'upload',
    icon: '⬆️',
    title: 'Share your own materials',
    subtitle: 'Upload summaries, questions, and notes so your class can learn from your work too.',
    badge: 'Community driven',
  },
  {
    key: 'organize',
    icon: '🔖',
    title: 'Stay organized',
    subtitle: 'Bookmark what matters and keep your best study resources close at hand.',
    badge: 'Never lose a note',
  },
  {
    key: 'launch',
    icon: '✨',
    title: 'Your revision journey starts here',
    subtitle: 'Swipe through the essentials, then jump into login and start learning with ExamBoard.',
    badge: 'Welcome aboard',
  },
]

export default function OnboardingScreen({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [finishing, setFinishing] = useState(false)
  const floatAnim = useRef(new Animated.Value(0)).current
  const scrollRef = useRef(null)

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 8,
          duration: 1400,
          useNativeDriver: true,
        }),
      ])
    )

    loop.start()
    return () => loop.stop()
  }, [floatAnim])

  const handleScroll = (event) => {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width)
    setCurrentIndex(Math.max(0, Math.min(slides.length - 1, nextIndex)))
  }

  const goNext = () => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = currentIndex + 1
      scrollRef.current?.scrollTo({ x: nextIndex * width, y: 0, animated: true })
      setCurrentIndex(nextIndex)
      return
    }

    finishOnboarding()
  }

  const finishOnboarding = async () => {
    if (finishing) return
    setFinishing(true)
    try {
      await AsyncStorage.setItem('onboardingComplete', 'true')
      onComplete?.()
    } catch (error) {
      console.error('Onboarding error:', error)
      onComplete?.()
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#070711" />
      <Animated.View style={[styles.glow, styles.glowOne, { transform: [{ translateY: floatAnim }] }]} />
      <Animated.View style={[styles.glow, styles.glowTwo, { transform: [{ translateY: floatAnim }] }]} />

      <View style={styles.topBar}>
        <Text style={styles.brand}> ExamBoard</Text>
        <TouchableOpacity onPress={finishOnboarding} disabled={finishing}>
          <Text style={styles.skipText}>{currentIndex === slides.length - 1 ? 'Finish' : 'Skip'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        style={styles.slider}
      >
        {slides.map((slide) => (
          <View key={slide.key} style={[styles.slide, { width }]}>
            <Animated.View style={[styles.card, { transform: [{ translateY: floatAnim }] }]}> 
              <Text style={styles.icon}>{slide.icon}</Text>
              <Text style={styles.title}>{slide.title}</Text>
              <Text style={styles.subtitle}>{slide.subtitle}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{slide.badge}</Text>
              </View>
            </Animated.View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.dots}>
          {slides.map((slide, index) => (
            <View
              key={slide.key}
              style={[styles.dot, index === currentIndex ? styles.dotActive : null]}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.cta} onPress={goNext} disabled={finishing}>
          <Text style={styles.ctaText}>{currentIndex === slides.length - 1 ? 'Continue to Login' : 'Next'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070711',
  },
  glow: {
    position: 'absolute',
    borderRadius: 999,
    opacity: 0.55,
  },
  glowOne: {
    width: 200,
    height: 200,
    backgroundColor: '#4a6cf7',
    top: -40,
    left: -40,
  },
  glowTwo: {
    width: 240,
    height: 240,
    backgroundColor: '#7c3aed',
    bottom: -60,
    right: -50,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 12,
    zIndex: 2,
  },
  brand: {
    color: '#4a6cf7',
    fontSize: 18,
    fontWeight: '800',
  },
  skipText: {
    color: '#c8c8e6',
    fontSize: 14,
    fontWeight: '600',
  },
  slider: {
    flex: 1,
  },
  slide: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: 'rgba(17, 17, 33, 0.92)',
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    shadowColor: '#4a6cf7',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 8,
  },
  icon: {
    fontSize: 44,
    marginBottom: 12,
  },
  title: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 10,
  },
  subtitle: {
    color: '#9aa0b8',
    fontSize: 15,
    lineHeight: 22,
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 18,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(74, 108, 247, 0.2)',
  },
  badgeText: {
    color: '#8ba3ff',
    fontSize: 12,
    fontWeight: '700',
  },
  bottomBar: {
    paddingHorizontal: 24,
    paddingBottom: 28,
    paddingTop: 8,
    zIndex: 2,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: '#4a6cf7',
    width: 24,
  },
  cta: {
    backgroundColor: '#4a6cf7',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  ctaText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
})
