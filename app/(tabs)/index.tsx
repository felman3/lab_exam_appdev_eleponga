import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface Question {
  id: number;
  category: string;
  stem: string;
  options: string[];
  correctIndex: number;
}

interface QuizOption {
  text: string;
  index: number;
  selectedOption: number | null;
  correctIndex: number;
  onSelect: (index: number) => void;
}

const questions: Question[] = [
  {
    id: 1,
    category: 'INTRODUCTION TO REACT NATIVE',
    stem: 'How does React Native render user interface elements components on mobile devices?',
    options: [
      'It compiles entirely into a standard website embedded inside a WebView.',
      'It bridges JavaScript code to invoke native platform UI views.',
      'It bypasses mobile OS architectures and draws pixels directly via Canvas.',
      'It translates everything into C++ binary files before execution.',
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    category: 'SETUP & ENVIRONMENT',
    stem: 'Which tool allows you to build and run React Native projects quickly without installing Android Studio or Xcode configurations locally?',
    options: [
      'Metro Bundler',
      'Expo Go',
      'React Native CLI',
      'Cocoapods',
    ],
    correctIndex: 1,
  },
  {
    id: 3,
    category: 'CORE COMPONENTS',
    stem: 'Which core React Native component maps directly to a native wrapper that displays plaintext on screen?',
    options: [
      '<View>',
      '<ScrollView>',
      '<Text>',
      '<SafeAreaView>',
    ],
    correctIndex: 2,
  },
  {
    id: 4,
    category: 'PROPS & CUSTOMIZATION',
    stem: "Which of the following best describes 'Props' in React Native?",
    options: [
      'Data managed internally within a component that can change over time.',
      'Global application values that cannot be accessed by child components.',
      'Immutable configuration arguments passed down from parent to child components.',
      'Functions used exclusively to run network requests.',
    ],
    correctIndex: 2,
  },
  {
    id: 5,
    category: 'STATE MANAGEMENT',
    stem: "When dealing with local component state via the 'useState' hook, what happens automatically when the state updater function is called?",
    options: [
      'The component triggers a re-render to update the user interface.',
      'The application completely restarts its bundle execution.',
      'The data is immediately stored permanently inside the device storage.',
      'The state freezes and becomes a read-only prop property.',
    ],
    correctIndex: 0,
  },
];

function QuizOption({
  text,
  index,
  selectedOption,
  correctIndex,
  onSelect,
}: QuizOption) {
  const isAnswered = selectedOption !== null;
  const isCorrect = index === correctIndex;
  const isSelected = selectedOption === index;

  let cardStyle = styles.optionCard;
  let badge: React.ReactNode = null;

  if (isAnswered) {
    if (isCorrect) {
      cardStyle = { ...styles.optionCard, ...styles.correctOption };
      
      badge = <IconSymbol name="checkmark.circle" size={20} color="#22C55E" />;
    } else if (isSelected) {
      cardStyle = { ...styles.optionCard, ...styles.wrongOption };
      
      badge = <IconSymbol name="xmark.circle" size={20} color="#EF4444" />;
    }
  }

  return (
    <TouchableOpacity
      style={cardStyle}
      onPress={() => !isAnswered && onSelect(index)}
      activeOpacity={isAnswered ? 1 : 0.7}
      disabled={isAnswered}
    >
      <Text style={styles.optionText}>{text}</Text>
      {badge}
    </TouchableOpacity>
  );
}

export default function LabExam1Screen() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [isExamFinished, setIsExamFinished] = useState<boolean>(false);

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    if (isExamFinished) return;
    setTimeLeft(30);
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          advanceQuestion();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [currentQuestionIndex, isExamFinished]);

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const advanceQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsExamFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setTimeLeft(30);
    setIsExamFinished(false);
  };

  const percentage = Math.round((score / questions.length) * 100);

  const getFeedback = (): string => {
    if (percentage >= 80) return 'Excellent work! Outstanding performance.';
    if (percentage >= 60) return 'Good effort! Keep practicing.';
    return 'Review the core fundamentals and try again.';
  };

  const timerColor = timeLeft <= 5 ? '#EF4444' : '#3B82F6';

 
  if (isExamFinished) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.resultsContainer}>
          
          <IconSymbol name="graduationcap.fill" size={64} color="#3B82F6" />
          <Text style={styles.resultsTitle}>Exam Results</Text>
          <Text style={styles.resultsSubtitle}>
            Score: {score} / {questions.length} Correct
          </Text>
          <Text style={styles.percentageText}>{percentage}%</Text>
          <Text style={styles.feedbackText}>{getFeedback()}</Text>
          <TouchableOpacity style={styles.restartButton} onPress={handleRestart}>


            <IconSymbol name="arrow.clockwise" size={18} color="#FFFFFF" />
            <Text style={styles.restartButtonText}>Restart Laboratory Exam</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.quizCard}>
          <View style={styles.headerRow}>
            <View style={styles.categoryBlock}>
              <Text style={styles.categoryLabel}>{currentQuestion.category}</Text>
              <Text style={styles.questionCounter}>
                Question {currentQuestionIndex + 1} of {questions.length}
              </Text>
            </View>

            <View style={[styles.timerBadge, { borderColor: timerColor }]}>
              <IconSymbol name="clock" size={14} color={timerColor} />
              <Text style={[styles.timerText, { color: timerColor }]}>
                {' '}{timeLeft}s
              </Text>
            </View>
          </View>


          <View style={styles.progressRail}>
            <View
              style={[
                styles.progressFill,
                { width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` as any },
              ]}
            />
          </View>

          <Text style={styles.questionStem}>{currentQuestion.stem}</Text>

          <View style={styles.optionsContainer}>
            {currentQuestion.options.map((option, index) => (
              <QuizOption
                key={index}
                text={option}
                index={index}
                selectedOption={selectedOption}
                correctIndex={currentQuestion.correctIndex}
                onSelect={handleOptionSelect}
              />
            ))}
          </View>

          <TouchableOpacity
            style={[
              styles.proceedButton,
              selectedOption === null && styles.proceedButtonDisabled,
            ]}
            onPress={advanceQuestion}
            disabled={selectedOption === null}
          >
            <Text style={styles.proceedButtonText}>Proceed to Next Question</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
    paddingBottom: 24,
  },
  quizCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  categoryBlock: {
    flex: 1,
    marginRight: 12,
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#3B82F6',
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  questionCounter: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  timerText: {
    fontSize: 13,
    fontWeight: '700',
  },
  progressRail: {
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    marginBottom: 20,
  },
  progressFill: {
    height: 4,
    backgroundColor: '#3B82F6',
    borderRadius: 2,
  },
  questionStem: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 24,
    marginBottom: 20,
  },
  optionsContainer: {
    gap: 10,
    marginBottom: 24,
  },
  optionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 14,
  },
  correctOption: {
    backgroundColor: '#F0FDF4',
    borderColor: '#22C55E',
  },
  wrongOption: {
    backgroundColor: '#FEF2F2',
    borderColor: '#EF4444',
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
  },
  proceedButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  proceedButtonDisabled: {
    backgroundColor: '#93C5FD',
  },
  proceedButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  resultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    gap: 8,
  },
  resultsTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 8,
  },
  resultsSubtitle: {
    fontSize: 16,
    color: '#64748B',
  },
  percentageText: {
    fontSize: 52,
    fontWeight: '800',
    color: '#3B82F6',
    marginVertical: 4,
  },
  feedbackText: {
    fontSize: 15,
    color: '#334155',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  restartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
  },

  restartButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});