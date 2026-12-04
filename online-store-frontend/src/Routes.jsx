import { BrowserRouter, Navigate, Route, Routes as RouterRoutes } from 'react-router-dom'
import Login from './auth/Login.jsx'
import Register from './auth/Register.jsx'

function Routes() {
  return (
    <BrowserRouter>
      <RouterRoutes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </RouterRoutes>
    </BrowserRouter>
  )
}

export default Routes
