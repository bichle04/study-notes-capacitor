// Danh sách các môn học trong ứng dụng
export const SUBJECTS = [
  { id: 'toan', name: 'Toán', color: '#4CAF50' },
  { id: 'ly', name: 'Lý', color: '#2196F3' },
  { id: 'hoa', name: 'Hóa', color: '#FF9800' },
  { id: 'anh', name: 'Tiếng Anh', color: '#9C27B0' },
  { id: 'cntt', name: 'CNTT', color: '#F44336' },
  { id: 'van', name: 'Văn', color: '#795548' }
];

// Mapping subject ID to display name
export const SUBJECT_NAMES = {
  'toan': 'Toán',
  'ly': 'Lý', 
  'hoa': 'Hóa',
  'anh': 'Tiếng Anh',
  'cntt': 'CNTT',
  'van': 'Văn'
};

// Storage keys cho Capacitor Preferences
export const STORAGE_KEYS = {
  NOTES_PREFIX: 'study_notes_',
  APP_CONFIG: 'study_notes_config'
};

// Routes constants
export const ROUTES = {
  HOME: '/',
  NOTES: '/notes/:subjectId',
  getNotesPath: (subjectId) => `/notes/${subjectId}`
};