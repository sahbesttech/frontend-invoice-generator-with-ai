import {BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom"
import {Toaster} from "react-hot-toast"
import LandingPage from "./pages/langingPage/LandingPage"
import Login from "./pages/auth/Login"
import Register from "./pages/auth/Register"
import Dashboard from "./pages/dashboard/Dashboard"
import CreateInvoice from "./pages/invoices/CreateInvoice"
import Allinvoices from "./pages/invoices/Allinvoices"
import InvoiceDetail from "./pages/invoices/InvoiceDetail"
import ProfilePage from "./pages/profilePage/ProfilePage"
import ProtectedRoute from "./components/auth/ProtectedRoute"
import { AuthProvider } from "./context/AuthContext"
const App = () => {
  return (
    <AuthProvider >
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/invoices" element={<Allinvoices />} />
              <Route path="/invoices/new" element={<CreateInvoice />} />
              <Route path="/invoices/:id" element={<InvoiceDetail />} />
              <Route path="/profile" element={<ProfilePage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

      </Router>
      <Toaster
      toastOptions={{
        className: "",
        style: {
          fontSize: "13px",
        }
      }} />
    </AuthProvider>
  )
}

export default App