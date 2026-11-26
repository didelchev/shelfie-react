import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes'
import "./styles/main.css"
import { AuthContextProvider } from './contexts/AuthContext'
import { ThemeContextProvider } from './contexts/ThemeContext'


createRoot(document.getElementById('root')).render(
  <StrictMode>
      <ThemeContextProvider>
        <AuthContextProvider >
          <RouterProvider router={router}/>
        </AuthContextProvider>
      </ThemeContextProvider>
  </StrictMode>,
)
