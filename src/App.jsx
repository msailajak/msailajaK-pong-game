import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './store'
import Landing from './pages/Landing'
import Onboarding from './pages/Onboarding'
import StudentHome from './pages/StudentHome'
import PostRequest from './pages/PostRequest'
import TutorBoard from './pages/TutorBoard'
import RequestDetail from './pages/RequestDetail'
import Profile from './pages/Profile'

function AppRoutes() {
  const { user } = useApp()

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/student" element={user?.role === 'student' ? <StudentHome /> : <Navigate to="/" />} />
        <Route path="/student/post" element={user?.role === 'student' ? <PostRequest /> : <Navigate to="/" />} />
        <Route path="/student/profile" element={user ? <Profile /> : <Navigate to="/" />} />
        <Route path="/tutor" element={user ? <TutorBoard /> : <Navigate to="/" />} />
        <Route path="/tutor/request/:id" element={user ? <RequestDetail /> : <Navigate to="/" />} />
        <Route path="/tutor/profile" element={user ? <Profile /> : <Navigate to="/" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  )
}
