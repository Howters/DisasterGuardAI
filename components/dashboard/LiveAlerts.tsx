'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, X, CheckCircle } from 'lucide-react'

export default function LiveAlerts() {
  const alerts = [
    {
      type: 'warning',
      message: 'Server overload detected. Auto-scaling resources...',
      action: 'Scaling in progress',
    },
    {
      type: 'success',
      message: 'Database connection restored automatically',
      action: 'Issue resolved',
    },
  ]

  const randomAlert = alerts[Math.floor(Math.random() * alerts.length)]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50, x: '-50%' }}
        animate={{ opacity: 1, y: 0, x: '-50%' }}
        exit={{ opacity: 0, y: -50, x: '-50%' }}
        className="fixed top-20 left-1/2 z-50 max-w-md w-full"
      >
        <div className={`${
          randomAlert.type === 'warning' 
            ? 'bg-yellow-50 border-yellow-200' 
            : 'bg-green-50 border-green-200'
        } border-2 rounded-xl shadow-2xl p-4`}>
          <div className="flex items-start gap-3">
            {randomAlert.type === 'warning' ? (
              <AlertTriangle className="w-6 h-6 text-yellow-600 animate-pulse" />
            ) : (
              <CheckCircle className="w-6 h-6 text-green-600" />
            )}
            <div className="flex-1">
              <div className="font-bold text-gray-900 mb-1">AI Alert</div>
              <div className="text-sm text-gray-700 mb-2">{randomAlert.message}</div>
              <div className={`text-xs font-medium px-3 py-1 rounded-full inline-block ${
                randomAlert.type === 'warning'
                  ? 'bg-yellow-200 text-yellow-800'
                  : 'bg-green-200 text-green-800'
              }`}>
                {randomAlert.action}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}


