import { Route, Routes } from 'react-router-dom'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'
import { DashboardPage } from '../pages/DashboardPage'
import { ContentPage } from '../pages/ContentPage'
import { ChatPage } from '../pages/ChatPage'
import { QuizPage } from '../pages/QuizPage'
import { AdminDashboard } from '../pages/admin/AdminDashboard'
import { AdminUsers } from '../pages/admin/AdminUsers'
import { IntroScientificSocialismPage } from '../pages/IntroScientificSocialismPage'
import { TimelinePage } from '../pages/TimelinePage'
import { KeyConceptsPage } from '../pages/KeyConceptsPage'
import { VietnamPathPage } from '../pages/VietnamPathPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/introduction" element={<IntroScientificSocialismPage />} />
      <Route path="/timeline" element={<TimelinePage />} />
      <Route path="/key-concepts" element={<KeyConceptsPage />} />
      <Route path="/vietnam-path" element={<VietnamPathPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/content/:slug" element={<ContentPage />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route path="/quiz" element={<QuizPage />} />

      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/users" element={<AdminUsers />} />
    </Routes>
  )
}

