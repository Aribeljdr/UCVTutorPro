import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { useTexts } from '@/hooks/useTexts'
import { motion } from 'framer-motion'
import {
  Home,
  User,
  BookOpen,
  ClipboardList,
  LogOut,
  GraduationCap,
  Database
} from 'lucide-react'

const Sidebar = () => {
  const location = useLocation()
  const { sidebarCollapsed, logout } = useAppStore()
  const { texts: navTexts, loading } = useTexts('navigation', 'es')

  const navigationItems = [
    {
      id: 'dashboard',
      label: navTexts?.nav?.courses || 'Cursos Disponibles',
      icon: Home,
      path: '/dashboard',
      emoji: '🏠'
    },
    {
      id: 'profile',
      label: 'Mi Perfil',
      icon: User,
      path: '/profile',
      emoji: '👤'
    },
    {
      id: 'topics',
      label: navTexts?.nav?.subjects || 'Temas por Repasar',
      icon: BookOpen,
      path: '/topics',
      emoji: '📚'
    },
    {
      id: 'exams',
      label: navTexts?.nav?.exams || 'Exámenes',
      icon: ClipboardList,
      path: '/exams',
      emoji: '📝'
    },
    {
      id: 'data',
      label: 'Chat Tutor',
      icon: Database,
      path: '/chat-data',
      emoji: '🤖'
    }
  ]

  const handleLogout = () => {
    if (window.confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      logout()
      window.location.href = '/login'
    }
  }

  const sidebarVariants = {
    expanded: { width: 256 },
    collapsed: { width: 80 }
  }

  return (
    <motion.aside
      initial={false}
      animate={sidebarCollapsed ? 'collapsed' : 'expanded'}
      variants={sidebarVariants}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="bg-white/10 backdrop-blur-2xl border-r border-white/20 text-slate-700 flex flex-col shrink-0 shadow-2xl"
    >
      {/* Header */}
      <motion.div
        className="p-6 text-center border-b border-white/20"
        layout
      >
        <motion.div
          className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <GraduationCap className="text-white" size={32} />
        </motion.div>

        {!sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-2xl font-bold text-gradient">Tutor Pro</h1>
            <p className="text-xs text-slate-500 mt-1">Tu plataforma de aprendizaje</p>
          </motion.div>
        )}
      </motion.div>

      {/* Navigation */}
      <nav className="flex-1 p-6 space-y-3">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path

          return (
            <Link
              key={item.id}
              to={item.path}
              className={`sidebar-link ${isActive ? 'active' : ''}`}
            >
              <motion.div
                className="flex items-center w-full"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.span
                  className="text-xl mr-4 group-hover:scale-110 transition-transform"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.3 }}
                >
                  {item.emoji}
                </motion.span>

                {!sidebarCollapsed && (
                  <motion.span
                    className="font-medium"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ delay: 0.1 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <motion.div className="p-6 border-t border-white/20" layout>
        <button
          onClick={handleLogout}
          className="sidebar-link w-full group text-slate-600 hover:text-red-600 hover:bg-red-500/20 hover:border-red-400/40"
        >
          <motion.div
            className="flex items-center w-full"
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.span
              className="text-xl mr-4 group-hover:scale-110 transition-transform"
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.3 }}
            >
              👋
            </motion.span>

            {!sidebarCollapsed && (
              <motion.span
                className="font-medium"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ delay: 0.1 }}
              >
{navTexts?.nav?.logout || 'Salir'}
              </motion.span>
            )}
          </motion.div>
        </button>
      </motion.div>
    </motion.aside>
  )
}

export default Sidebar