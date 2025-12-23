'use client'

import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Cpu, HardDrive, Activity, Wifi, AlertTriangle, CheckCircle } from 'lucide-react'

export default function SystemHealth() {
  const [systemData, setSystemData] = useState<any[]>([])
  const [currentMetrics, setCurrentMetrics] = useState({
    cpu: 45,
    memory: 62,
    network: 38,
    disk: 55,
  })

  useEffect(() => {
    const generateData = () => {
      const now = new Date()
      const data = []
      for (let i = 20; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60000)
        data.push({
          time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          cpu: Math.floor(Math.random() * 30 + 40),
          memory: Math.floor(Math.random() * 20 + 55),
          network: Math.floor(Math.random() * 25 + 30),
        })
      }
      return data
    }

    setSystemData(generateData())

    const interval = setInterval(() => {
      setSystemData(prev => {
        const newData = [...prev.slice(1)]
        const now = new Date()
        newData.push({
          time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          cpu: Math.floor(Math.random() * 30 + 40),
          memory: Math.floor(Math.random() * 20 + 55),
          network: Math.floor(Math.random() * 25 + 30),
        })
        return newData
      })

      setCurrentMetrics({
        cpu: Math.floor(Math.random() * 30 + 40),
        memory: Math.floor(Math.random() * 20 + 55),
        network: Math.floor(Math.random() * 25 + 30),
        disk: Math.floor(Math.random() * 15 + 50),
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const metrics = [
    { 
      label: 'CPU Usage', 
      value: currentMetrics.cpu, 
      icon: Cpu, 
      color: 'text-blue-600',
      bgColor: 'bg-blue-500/10',
      status: currentMetrics.cpu > 80 ? 'critical' : currentMetrics.cpu > 60 ? 'warning' : 'healthy'
    },
    { 
      label: 'Memory', 
      value: currentMetrics.memory, 
      icon: HardDrive, 
      color: 'text-purple-600',
      bgColor: 'bg-purple-500/10',
      status: currentMetrics.memory > 80 ? 'critical' : currentMetrics.memory > 65 ? 'warning' : 'healthy'
    },
    { 
      label: 'Network', 
      value: currentMetrics.network, 
      icon: Wifi, 
      color: 'text-green-600',
      bgColor: 'bg-green-500/10',
      status: currentMetrics.network > 80 ? 'critical' : currentMetrics.network > 60 ? 'warning' : 'healthy'
    },
    { 
      label: 'Disk I/O', 
      value: currentMetrics.disk, 
      icon: Activity, 
      color: 'text-orange-600',
      bgColor: 'bg-orange-500/10',
      status: currentMetrics.disk > 80 ? 'critical' : currentMetrics.disk > 60 ? 'warning' : 'healthy'
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-500'
      case 'warning': return 'text-yellow-500'
      default: return 'text-green-500'
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Real-Time System Health</h2>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-600">Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((metric) => (
          <div key={metric.label} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <div className={`${metric.bgColor} p-2 rounded-lg`}>
                <metric.icon className={`w-5 h-5 ${metric.color}`} />
              </div>
              {metric.status === 'healthy' ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <AlertTriangle className={`w-5 h-5 ${getStatusColor(metric.status)}`} />
              )}
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{metric.value}%</div>
            <div className="text-sm text-gray-600">{metric.label}</div>
            <div className="mt-2 bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  metric.status === 'critical' ? 'bg-red-500' :
                  metric.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${metric.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">AI-Powered Predictions</h3>
        <div className="space-y-3">
          <div className="bg-white rounded-lg p-4 border border-yellow-200">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5" />
              <div className="flex-1">
                <div className="font-semibold text-gray-900">Memory Usage Trending Up</div>
                <div className="text-sm text-gray-600 mt-1">
                  Predicted to exceed 80% threshold in approximately 25 minutes
                </div>
                <button className="mt-2 text-sm font-medium text-blue-600 hover:text-blue-700">
                  Auto-scale resources →
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 border border-green-200">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
              <div className="flex-1">
                <div className="font-semibold text-gray-900">All Systems Nominal</div>
                <div className="text-sm text-gray-600 mt-1">
                  No critical issues detected in the next 2 hours
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Historical Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={systemData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="time" stroke="#6b7280" style={{ fontSize: '12px' }} />
            <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb',
                borderRadius: '0.5rem',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }} 
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="cpu" 
              stroke="#3b82f6" 
              strokeWidth={2}
              name="CPU %"
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="memory" 
              stroke="#a855f7" 
              strokeWidth={2}
              name="Memory %"
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="network" 
              stroke="#10b981" 
              strokeWidth={2}
              name="Network %"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}


