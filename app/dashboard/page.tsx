'use client'

import { useState, useEffect } from 'react'
import DashboardNav from '@/components/dashboard/DashboardNav'
import SystemHealth from '@/components/dashboard/SystemHealth'
import PipelineMonitor from '@/components/dashboard/PipelineMonitor'
import AlertLog from '@/components/dashboard/AlertLog'
import AIRecommendations from '@/components/dashboard/AIRecommendations'
import LiveAlerts from '@/components/dashboard/LiveAlerts'

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState('overview')
  const [showLiveAlert, setShowLiveAlert] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setShowLiveAlert(true)
        setTimeout(() => setShowLiveAlert(false), 5000)
      }
    }, 15000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <DashboardNav activeSection={activeSection} setActiveSection={setActiveSection} />
      
      {showLiveAlert && <LiveAlerts />}

      <div className="flex">
        <main className="flex-1 p-8 ml-0 lg:ml-64">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
              <p className="text-gray-600">Real-time monitoring and AI-powered insights</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              <div className="xl:col-span-3 space-y-6">
                <SystemHealth />
                <PipelineMonitor />
                <AlertLog />
              </div>

              <div className="xl:col-span-1">
                <AIRecommendations />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}


