import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Hero from './components/Hero'
import LatestAnnouncements from './components/LatestAnnouncements'
import About from './components/About'
import Gallery from './components/Gallery'
import Download from './components/Download'
import Contact from './components/Contact'
import Announcements from './pages/Announcements'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import ForgotPassword from './pages/ForgotPassword'
import AdminDashboard from './pages/AdminDashboard'

function Layout({ children }) {
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter basename="/game-website-react">
      <AuthProvider>
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <Hero />
                <LatestAnnouncements />
              </Layout>
            }
          />
          <Route path="/about" element={<Layout><About /></Layout>} />
          <Route path="/gallery" element={<Layout><Gallery /></Layout>} />
          <Route path="/download" element={<Layout><Download /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />
          <Route path="/announcements" element={<Layout><Announcements /></Layout>} />
          <Route path="/login" element={<Layout><Login /></Layout>} />
          <Route path="/signup" element={<Layout><SignUp /></Layout>} />
          <Route path="/forgot-password" element={<Layout><ForgotPassword /></Layout>} />
          <Route
            path="/admin"
            element={
              <Layout>
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              </Layout>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App