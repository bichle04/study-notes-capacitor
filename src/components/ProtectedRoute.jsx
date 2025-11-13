import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { SUBJECT_NAMES } from '../constants';

/**
 * Component bảo vệ route để kiểm tra subjectId có hợp lệ không
 * Nếu subjectId không tồn tại trong SUBJECT_NAMES, redirect về trang chủ
 */
const ProtectedRoute = ({ children }) => {
  const { subjectId } = useParams();
  
  // Kiểm tra subjectId có hợp lệ không
  if (!SUBJECT_NAMES[subjectId]) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

export default ProtectedRoute;