import { useNavigate, useLocation } from 'react-router-dom';
import { useCallback } from 'react';

/**
 * Custom hook để quản lý navigation trong Study Notes app
 */
export const useAppNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Điều hướng đến trang ghi chú của môn học
  const goToNotes = useCallback((subjectId) => {
    navigate(`/notes/${subjectId}`);
  }, [navigate]);

  // Quay lại trang chủ
  const goToHome = useCallback(() => {
    navigate('/');
  }, [navigate]);

  // Quay lại trang trước đó
  const goBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  // Kiểm tra có đang ở trang chủ không
  const isHomePage = location.pathname === '/';

  // Kiểm tra có đang ở trang ghi chú không
  const isNotePage = location.pathname.startsWith('/notes/');

  // Lấy subjectId từ URL hiện tại (nếu có)
  const getCurrentSubjectId = useCallback(() => {
    const match = location.pathname.match(/^\/notes\/(.+)$/);
    return match ? match[1] : null;
  }, [location.pathname]);

  return {
    goToNotes,
    goToHome,
    goBack,
    isHomePage,
    isNotePage,
    getCurrentSubjectId,
    currentPath: location.pathname
  };
};