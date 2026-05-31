import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AuthProvider } from './Context/AuthContext'
import Login from './Components/Login'
import Dashboard from './Pages/Dashboard'
import PrivateRoute from './Components/PrivateRoute'

const queryClient = new QueryClient()

const router = createBrowserRouter([
  { path: '/login',     element: <Login /> },
  {
    path: '/dashboard',
    element: (
      <PrivateRoute requiredRole="admin">
        <Dashboard />
      </PrivateRoute>
    ),
  },
  { path: '*', element: <Login /> },  // cualquier ruta desconocida → login
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>
)