import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import NotePage from './pages/NotePage';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import { ToastContainer, useToast } from './components/Toast';
import './App.css';

// Toast context để share toast functions
const ToastContext = React.createContext();
export const useAppToast = () => React.useContext(ToastContext);

function App() {
  const toast = useToast();

  return (
    <ErrorBoundary>
      <ToastContext.Provider value={toast}>
        <Router>
          <Layout>
            <Routes>
              {/* Route trang chủ - danh sách môn học */}
              <Route path="/" element={<HomePage />} />
              
              {/* Route trang ghi chú cho từng môn học (có bảo vệ) */}
              <Route 
                path="/notes/:subjectId" 
                element={
                  <ProtectedRoute>
                    <NotePage />
                  </ProtectedRoute>
                } 
              />
              
              {/* Redirect các route không hợp lệ về trang chủ */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
          <ToastContainer toasts={toast.toasts} onRemove={toast.removeToast} />
        </Router>
      </ToastContext.Provider>
    </ErrorBoundary>
  );
}

export default App
