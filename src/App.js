import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Receitas from './pages/Receitas';
import Despesas from './pages/Despesas';
import Investimentos from './pages/Investimentos';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Rotas públicas */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Rotas protegidas */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/receitas"
            element={
              <ProtectedRoute>
                <Layout>
                  <Receitas />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/despesas"
            element={
              <ProtectedRoute>
                <Layout>
                  <Despesas />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/investimentos"
            element={
              <ProtectedRoute>
                <Layout>
                  <Investimentos />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Rota raiz - redireciona para dashboard se autenticado, senão para login */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Rota catch-all para páginas não encontradas */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
