import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import Layout from '@/components/layout/Layout'
import Dashboard from '@/pages/Dashboard'
import Profile from '@/pages/Profile'
import Topics from '@/pages/Topics'
import Exams from '@/pages/Exams'
import Quiz from '@/pages/Quiz'
import Subjects from '@/pages/Subjects'
import DataManagement from '@/pages/DataManagement'
import ChatDataManagement from '@/pages/ChatDataManagement'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import LoadingScreen from '@/components/common/LoadingScreen'

function App() {
  const { isAuthenticated, loading } = useAppStore()

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/login"
        element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" replace />}
      />
      <Route
        path="/register"
        element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" replace />}
      />

      {/* Protected Routes */}
      <Route
        path="/"
        element={isAuthenticated ? <Layout /> : <Navigate to="/login" replace />}
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="topics" element={<Topics />} />
        <Route path="exams" element={<Exams />} />
        <Route path="quiz/:subjectId" element={<Quiz />} />
        <Route path="subjects/:id" element={<Subjects />} />
        <Route path="data" element={<DataManagement />} />
        <Route path="chat-data" element={<ChatDataManagement />} />

        {/* Future routes for assessment, etc. */}
        {/* <Route path="assessment" element={<Assessment />} />
        <Route path="assessment/:subjectId" element={<SubjectAssessment />} /> */}
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App