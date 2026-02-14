import { Routes, Route, Navigate } from 'react-router-dom'
import Login from '../features/auth/Login'
import Register from '../features/auth/Register'
import FarmerHome from '../pages/FarmerHome'
import ChatInterface from '../pages/ChatInterface'
import WeatherSection from '../pages/WeatherSection'
import CropAdviceSection from '../pages/CropAdviceSection'
import GovernmentSchemesSection from '../pages/GovernmentSchemesSection'
import ProtectedRoute from './ProtectedRoute'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <FarmerHome />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/chat"
        element={
          <ProtectedRoute>
            <ChatInterface />
          </ProtectedRoute>
        }
      />

      <Route
        path="/weather"
        element={
          <ProtectedRoute>
            <WeatherSection />
          </ProtectedRoute>
        }
      />

      <Route
        path="/crops"
        element={
          <ProtectedRoute>
            <CropAdviceSection />
          </ProtectedRoute>
        }
      />

      <Route
        path="/schemes"
        element={
          <ProtectedRoute>
            <GovernmentSchemesSection />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
