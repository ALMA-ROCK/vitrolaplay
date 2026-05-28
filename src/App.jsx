import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import AppShell from './components/AppShell/AppShell.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import PageLoader from './components/PageLoader/PageLoader.jsx';

const Splash = lazy(() => import('./pages/Splash/Splash.jsx'));
const Login = lazy(() => import('./pages/Auth/Login.jsx'));
const Register = lazy(() => import('./pages/Auth/Register.jsx'));
const PublicHome = lazy(() => import('./pages/PublicHome/PublicHome.jsx'));
const ArtistProfile = lazy(() => import('./pages/ArtistProfile/ArtistProfile.jsx'));
const RequestSong = lazy(() => import('./pages/RequestSong/RequestSong.jsx'));
const Checkout = lazy(() => import('./pages/Checkout/Checkout.jsx'));
const AdminDashboard = lazy(() => import('./pages/Admin/AdminDashboard.jsx'));
const PlaylistAdmin = lazy(() => import('./pages/Admin/PlaylistAdmin.jsx'));
const OrdersAdmin = lazy(() => import('./pages/Admin/OrdersAdmin.jsx'));
const Settings = lazy(() => import('./pages/Settings/Settings.jsx'));
const Stats = lazy(() => import('./pages/Stats/Stats.jsx'));
const History = lazy(() => import('./pages/History/History.jsx'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound.jsx'));

export default function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/splash" element={<Splash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Register />} />
          <Route element={<AppShell />}>
            <Route path="/" element={<PublicHome />} />
            <Route path="/artista/:id" element={<ArtistProfile />} />
            <Route path="/pedido" element={<RequestSong />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pedidos"
              element={
                <ProtectedRoute>
                  <OrdersAdmin />
                </ProtectedRoute>
              }
            />
            <Route
              path="/playlist"
              element={
                <ProtectedRoute>
                  <PlaylistAdmin />
                </ProtectedRoute>
              }
            />
            <Route
              path="/configuracoes"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/estatisticas"
              element={
                <ProtectedRoute>
                  <Stats />
                </ProtectedRoute>
              }
            />
            <Route
              path="/historico"
              element={
                <ProtectedRoute>
                  <History />
                </ProtectedRoute>
              }
            />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}
