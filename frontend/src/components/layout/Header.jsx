import React from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const Header = ({ title = 'Dashboard' }) => {
  const { currentUser, sidebarCollapsed, toggleSidebar } = useAppStore()

  const displayName = currentUser?.email === 'admin@test.com'
    ? 'Administrador'
    : (currentUser?.name || 'Usuario')

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/80 backdrop-blur-xl shadow-lg border-b border-slate-200/50 p-4 flex justify-between items-center shrink-0"
    >
      <div className="flex items-center space-x-4">
        {/* Sidebar Toggle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleSidebar}
          className="p-2 rounded-xl hover:bg-slate-100 transition-colors lg:hidden"
        >
          {sidebarCollapsed ? (
            <Menu size={24} className="text-slate-600" />
          ) : (
            <X size={24} className="text-slate-600" />
          )}
        </motion.button>

        {/* Page Title */}
        <motion.h2
          key={title}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="text-3xl font-bold text-gradient"
        >
          {title}
        </motion.h2>
      </div>

      {/* User Info */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-right glass-card p-3 rounded-xl border border-slate-200"
      >
        <motion.p
          className="font-semibold text-slate-700"
          whileHover={{ scale: 1.02 }}
        >
          {displayName}
        </motion.p>
        <p className="text-sm text-slate-500">
          {currentUser?.email || 'usuario@ejemplo.com'}
        </p>
      </motion.div>
    </motion.header>
  )
}

export default Header