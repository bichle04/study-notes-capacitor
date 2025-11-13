import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { SUBJECT_NAMES } from '../constants';
import storageService from '../services/storageService';
import { useAppNavigation } from '../hooks/useAppNavigation';
import { useAppToast } from '../App';

const NoteEditor = () => {
  const { subjectId } = useParams();
  const { goToHome } = useAppNavigation();
  const toast = useAppToast();
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');
  const [noteTitle, setNoteTitle] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  const subjectName = SUBJECT_NAMES[subjectId] || 'Môn học';

  useEffect(() => {
    // Load notes từ storage
    const loadNotes = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const savedNotes = await storageService.getNotes(subjectId);
        setNotes(savedNotes);
      } catch (err) {
        console.error('Lỗi khi load ghi chú:', err);
        setError('Không thể tải ghi chú. Vui lòng thử lại.');
      } finally {
        setIsLoading(false);
      }
    };
    
    loadNotes();
  }, [subjectId]);

  const handleAddNote = async () => {
    if (noteTitle.trim() && newNote.trim() && !isSaving) {
      try {
        setIsSaving(true);
        const note = storageService.createNote(noteTitle, newNote, subjectId);
        
        // Lưu vào storage
        const success = await storageService.saveNote(subjectId, note);
        
        if (success) {
          // Cập nhật state local
          setNotes([note, ...notes]);
          setNoteTitle('');
          setNewNote('');
          toast.showSuccess('Đã thêm ghi chú thành công!');
        } else {
          toast.showError('Có lỗi xảy ra khi lưu ghi chú. Vui lòng thử lại!');
        }
      } catch (error) {
        console.error('Lỗi khi thêm ghi chú:', error);
        toast.showError('Không thể lưu ghi chú. Vui lòng kiểm tra kết nối!');
      } finally {
        setIsSaving(false);
      }
    }
  };

  const handleDeleteNote = async (noteId) => {
    // Xác nhận trước khi xóa
    if (window.confirm('Bạn có chắc chắn muốn xóa ghi chú này?')) {
      try {
        const success = await storageService.deleteNote(subjectId, noteId);
        
        if (success) {
          // Cập nhật state local
          setNotes(notes.filter(note => note.id !== noteId));
          toast.showSuccess('Đã xóa ghi chú!');
        } else {
          toast.showError('Không thể xóa ghi chú. Vui lòng thử lại!');
        }
      } catch (error) {
        console.error('Lỗi khi xóa ghi chú:', error);
        toast.showError('Có lỗi xảy ra khi xóa ghi chú!');
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN') + ' ' + date.toLocaleTimeString('vi-VN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="note-editor">
      <div className="header">
        <button className="back-button" onClick={goToHome}>
          ← Quay lại
        </button>
        <h1>Ghi chú {subjectName}</h1>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-button">
            Thử lại
          </button>
        </div>
      )}

      <div className="add-note-form">
        <input
          type="text"
          placeholder="Tiêu đề ghi chú..."
          value={noteTitle}
          onChange={(e) => setNoteTitle(e.target.value)}
          className="note-title-input"
          disabled={isSaving}
        />
        <textarea
          placeholder="Nhập nội dung ghi chú..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              handleAddNote();
            }
          }}
          className="note-content-input"
          rows="4"
          disabled={isSaving}
          aria-label="Nội dung ghi chú, nhấn Ctrl+Enter để lưu nhanh"
        />
        <button 
          onClick={handleAddNote} 
          className={`add-note-button ${isSaving ? 'loading' : ''}`}
          disabled={isSaving || !noteTitle.trim() || !newNote.trim()}
        >
          {isSaving ? 'Đang lưu...' : 'Thêm ghi chú'}
        </button>
      </div>

      <div className="notes-list">
        {isLoading ? (
          <div className="loading-notes">
            <p>Đang tải ghi chú...</p>
          </div>
        ) : notes.length === 0 ? (
          <div className="no-notes">
            <p>Chưa có ghi chú nào cho môn {subjectName}</p>
            <p>Hãy thêm ghi chú đầu tiên!</p>
          </div>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="note-item">
              <div className="note-header">
                <h3>{note.title}</h3>
                <button 
                  onClick={() => handleDeleteNote(note.id)}
                  className="delete-button"
                >
                  Xóa
                </button>
              </div>
              <p className="note-content">{note.content}</p>
              <span className="note-date">{formatDate(note.createdAt)}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NoteEditor;