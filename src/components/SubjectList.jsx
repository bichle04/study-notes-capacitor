import React, { useState, useEffect, useCallback } from 'react';
import { SUBJECTS } from '../constants';
import storageService from '../services/storageService';
import { useAppNavigation } from '../hooks/useAppNavigation';
import { useRefreshOnFocus } from '../hooks/useUtilities';

const SubjectList = () => {
  const { goToNotes } = useAppNavigation();
  const [noteCounts, setNoteCounts] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // Memoize load function để tránh re-create không cần thiết
  const loadNoteCounts = useCallback(async () => {
    try {
      setIsLoading(true);
      const counts = {};
      
      // Load parallel để tăng performance
      const countPromises = SUBJECTS.map(async (subject) => {
        const count = await storageService.getNoteCount(subject.id);
        return { id: subject.id, count };
      });
      
      const results = await Promise.all(countPromises);
      results.forEach(({ id, count }) => {
        counts[id] = count;
      });
      
      setNoteCounts(counts);
    } catch (error) {
      console.error('Lỗi khi load số lượng ghi chú:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNoteCounts();
  }, [loadNoteCounts]);

  // Refresh data khi user quay lại tab/window
  useRefreshOnFocus(loadNoteCounts);

  const handleSubjectClick = (subjectId) => {
    goToNotes(subjectId);
  };

  const handleKeyPress = (event, subjectId) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!isLoading) {
        handleSubjectClick(subjectId);
      }
    }
  };

  return (
    <div className="subject-list">
      <div className="header">
        <h1>Study Notes</h1>
        <p>Chọn môn học để xem và thêm ghi chú</p>
      </div>
      
      <div className="subjects-grid">
        {SUBJECTS.map((subject) => (
          <div
            key={subject.id}
            className={`subject-card ${isLoading ? 'loading' : ''}`}
            onClick={() => !isLoading && handleSubjectClick(subject.id)}
            onKeyDown={(e) => handleKeyPress(e, subject.id)}
            style={{ borderLeftColor: subject.color }}
            tabIndex={isLoading ? -1 : 0}
            role="button"
            aria-label={`Mở ghi chú cho môn ${subject.name}. Hiện có ${noteCounts[subject.id] || 0} ghi chú.`}
          >
            <h3>{subject.name}</h3>
            <p>
              {isLoading ? (
                <span className="loading-dots">Loading...</span>
              ) : (
                `${noteCounts[subject.id] || 0} ghi chú`
              )}
            </p>
            <span className="card-arrow">→</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectList;