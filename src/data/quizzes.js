/**
 * Mock Quizzes Data - Aligned with Firestore Schema
 * collections/quizzes/{quizId}
 */
export const mockQuizzes = [
  {
    quizId: 'quiz_001',
    subjectId: 'subject_001',
    title: 'JavaScript Variables & Types',
    description: 'Test your knowledge on JavaScript variables, data types, and operations',
    totalQuestions: 5,
    timeLimitSeconds: 900, // 15 minutes
    totalMarks: 50,
    difficulty: 'beginner',
    createdBy: 'admin_001',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    isActive: true,
    isDeleted: false,
  },
  {
    quizId: 'quiz_002',
    subjectId: 'subject_002',
    title: 'React Hooks & State Management',
    description: 'Understanding React Hooks and state management patterns',
    totalQuestions: 5,
    timeLimitSeconds: 1200, // 20 minutes
    totalMarks: 50,
    difficulty: 'intermediate',
    createdBy: 'admin_001',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
    isActive: true,
    isDeleted: false,
  },
  {
    quizId: 'quiz_003',
    subjectId: 'subject_003',
    title: 'CSS Flexbox Mastery',
    description: 'Master CSS Flexbox layout techniques and best practices',
    totalQuestions: 5,
    timeLimitSeconds: 900,
    totalMarks: 50,
    difficulty: 'intermediate',
    createdBy: 'admin_001',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    isActive: true,
    isDeleted: false,
  },
]

export default mockQuizzes
