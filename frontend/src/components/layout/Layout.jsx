import React from 'react'
import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import Sidebar from './Sidebar'
import Header from './Header'
import { useAppStore } from '@/stores/useAppStore'

const Layout = () => {
  const { currentUser } = useAppStore()

  if (!currentUser) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">🎓</div>
          <h2 className="text-2xl font-bold text-slate-700 mb-2">
            Redirigiendo...
          </h2>
          <p className="text-slate-600">
            No has iniciado sesión
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="flex h-screen gradient-bg">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex-1 p-6 lg:p-8 overflow-y-auto bg-gradient-to-br from-slate-50 to-slate-100"
        >
          <Outlet />
        </motion.main>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center py-3 bg-white border-t border-slate-200 text-slate-500 text-xs shrink-0"
        >
          <p>Realizado por Grupo 3 - UCV Machine Learning</p>
        </motion.footer>
      </div>
    </div>
  )
}

export default Layout