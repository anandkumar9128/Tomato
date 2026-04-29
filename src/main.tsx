import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { AppProvider } from './context/AppContext.tsx'
import 'leaflet/dist/leaflet.css';
import { SocketProvider } from './context/SocketContext.tsx'

export const authService='https://tomato-auth-fynb.onrender.com';
export const restaurantService='https://restaurant-service-1zrl.onrender.com';
export const utilsService='https://utils-service-kv6z.onrender.com';
export const realtimeService='https://realtime-service-upkf.onrender.com';
export const riderService='https://rider-service-sb51.onrender.com';
export const adminService='https://admin-service-1pj3.onrender.com';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="437489732655-kq0kl2a7u2nhobpfs9lml1tbdkud940a.apps.googleusercontent.com">
      <AppProvider>
        <SocketProvider>
          <App />
        </SocketProvider>
      </AppProvider>
    </GoogleOAuthProvider>
  </StrictMode>,
)
