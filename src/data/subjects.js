/**
 * Mock Subjects Data - Aligned with Firestore Schema
 * collections/subjects/{subjectId}
 */
export const mockSubjects = [
  {
    subjectId: 'subject_001',
    subjectName: 'JavaScript Fundamentals',
    subjectCode: 'JS101',
    description: 'Master the basics of JavaScript programming language',
    createdBy: 'admin_001',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    isActive: true,
    isDeleted: false,
  },
  {
    subjectId: 'subject_002',
    subjectName: 'React Basics',
    subjectCode: 'REACT101',
    description: 'Learn React library and component-based architecture',
    createdBy: 'admin_001',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
    isActive: true,
    isDeleted: false,
  },
  {
    subjectId: 'subject_003',
    subjectName: 'Web Design',
    subjectCode: 'DESIGN101',
    description: 'UI/UX and CSS fundamentals for web design',
    createdBy: 'admin_001',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    isActive: true,
    isDeleted: false,
  },
]

export default mockSubjects
