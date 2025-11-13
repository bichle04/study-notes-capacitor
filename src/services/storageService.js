import { Preferences } from '@capacitor/preferences';
import { STORAGE_KEYS } from '../constants';

class StorageService {
  
  /**
   * Lấy tất cả ghi chú của một môn học
   * @param {string} subjectId - ID của môn học
   * @returns {Promise<Array>} - Mảng các ghi chú
   */
  async getNotes(subjectId) {
    try {
      const key = `${STORAGE_KEYS.NOTES_PREFIX}${subjectId}`;
      const { value } = await Preferences.get({ key });
      
      if (value) {
        const notes = JSON.parse(value);
        // Sắp xếp theo thời gian tạo mới nhất
        return notes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
      
      return [];
    } catch (error) {
      console.error('Lỗi khi đọc ghi chú:', error);
      return [];
    }
  }

  /**
   * Lưu ghi chú mới cho một môn học
   * @param {string} subjectId - ID của môn học
   * @param {Object} note - Object ghi chú mới
   * @returns {Promise<boolean>} - true nếu lưu thành công
   */
  async saveNote(subjectId, note) {
    try {
      const currentNotes = await this.getNotes(subjectId);
      const updatedNotes = [note, ...currentNotes];
      
      const key = `${STORAGE_KEYS.NOTES_PREFIX}${subjectId}`;
      await Preferences.set({
        key,
        value: JSON.stringify(updatedNotes)
      });
      
      return true;
    } catch (error) {
      console.error('Lỗi khi lưu ghi chú:', error);
      return false;
    }
  }

  /**
   * Xóa một ghi chú cụ thể
   * @param {string} subjectId - ID của môn học
   * @param {number} noteId - ID của ghi chú cần xóa
   * @returns {Promise<boolean>} - true nếu xóa thành công
   */
  async deleteNote(subjectId, noteId) {
    try {
      const currentNotes = await this.getNotes(subjectId);
      const updatedNotes = currentNotes.filter(note => note.id !== noteId);
      
      const key = `${STORAGE_KEYS.NOTES_PREFIX}${subjectId}`;
      await Preferences.set({
        key,
        value: JSON.stringify(updatedNotes)
      });
      
      return true;
    } catch (error) {
      console.error('Lỗi khi xóa ghi chú:', error);
      return false;
    }
  }

  /**
   * Cập nhật một ghi chú đã có
   * @param {string} subjectId - ID của môn học
   * @param {Object} updatedNote - Ghi chú đã được cập nhật
   * @returns {Promise<boolean>} - true nếu cập nhật thành công
   */
  async updateNote(subjectId, updatedNote) {
    try {
      const currentNotes = await this.getNotes(subjectId);
      const noteIndex = currentNotes.findIndex(note => note.id === updatedNote.id);
      
      if (noteIndex !== -1) {
        currentNotes[noteIndex] = { ...updatedNote, updatedAt: new Date().toISOString() };
        
        const key = `${STORAGE_KEYS.NOTES_PREFIX}${subjectId}`;
        await Preferences.set({
          key,
          value: JSON.stringify(currentNotes)
        });
        
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Lỗi khi cập nhật ghi chú:', error);
      return false;
    }
  }

  /**
   * Lấy tổng số ghi chú của một môn học
   * @param {string} subjectId - ID của môn học
   * @returns {Promise<number>} - Số lượng ghi chú
   */
  async getNoteCount(subjectId) {
    try {
      const notes = await this.getNotes(subjectId);
      return notes.length;
    } catch (error) {
      console.error('Lỗi khi đếm ghi chú:', error);
      return 0;
    }
  }

  /**
   * Xóa tất cả ghi chú của một môn học
   * @param {string} subjectId - ID của môn học
   * @returns {Promise<boolean>} - true nếu xóa thành công
   */
  async clearSubjectNotes(subjectId) {
    try {
      const key = `${STORAGE_KEYS.NOTES_PREFIX}${subjectId}`;
      await Preferences.remove({ key });
      return true;
    } catch (error) {
      console.error('Lỗi khi xóa tất cả ghi chú:', error);
      return false;
    }
  }

  /**
   * Tạo object ghi chú mới với cấu trúc chuẩn
   * @param {string} title - Tiêu đề ghi chú
   * @param {string} content - Nội dung ghi chú
   * @param {string} subjectId - ID môn học
   * @returns {Object} - Object ghi chú hoàn chỉnh
   */
  createNote(title, content, subjectId) {
    return {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      subject: subjectId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
}

const storageService = new StorageService();
export default storageService;