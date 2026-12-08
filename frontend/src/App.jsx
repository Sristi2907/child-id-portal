import { Routes, Route } from 'react-router-dom'
import PageBackground from './components/PageBackground.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'

export default function App() {
  return (
    <PageBackground>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard/:role" element={<Dashboard />} />
        <Route path="/dashboard/:role/:section" element={<Dashboard />} />
      </Routes>
    </PageBackground>
  )
}