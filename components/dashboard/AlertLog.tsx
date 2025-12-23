'use client'

import { useState, useEffect } from 'react'
import { AlertTriangle, CheckCircle, Info, XCircle, Clock } from 'lucide-react'

interface Alert {
  id: number
  type: 'critical' | 'warning' | 'info' | 'success'
  title: string
  message: string
  action: string
  timestamp: string
}

export default function AlertLog() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: 1,
      type: 'success',
      title: 'Service Auto-Restarted',
      message: 'API Gateway service detected as unresponsive and was automatically restarted',
      action: 'Service restarted successfully',
      timestamp: '2 mins ago',
    },
    {
      id: 2,
      type: 'warning',
      title: 'High Memory Usage Detected',
      message: 'Server memory usage reached 85% threshold',
      action: 'Alert sent to admin team',
      timestamp: '5 mins ago',
    },
    {
      id: 3,
      type: 'success',
      title: 'Pipeline Auto-Recovery',
      message: 'Data validation pipeline failed and was automatically retried',
      action: 'Pipeline completed successfully on retry',
      timestamp: '12 mins ago',
    },
    {
      id: 4,
      type: 'info',
      title: 'Scheduled Maintenance',
      message: 'System backup completed successfully',
      action: 'Backup stored in cloud storage',
      timestamp: '30 mins ago',
    },
    {
      id: 5,
      type: 'warning',
      title: 'API Rate Limit Approaching',
      message: 'External API calls approaching rate limit threshold',
      action: 'Request throttling enabled',
      timestamp: '1 hour ago',
    },
  ])

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      case 'info':
        return <Info className="w-5 h-5 text-blue-500" />
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      default:
        return <Info className="w-5 h-5 text-gray-500" />
    }
  }

  const getAlertBg = (type: string) => {
    switch (type) {
      case 'critical':
        return 'bg-red-50 border-red-200'
      case 'warning':
        return 'bg-yellow-50 border-yellow-200'
      case 'info':
        return 'bg-blue-50 border-blue-200'
      case 'success':
        return 'bg-green-50 border-green-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Alert Log & Automated Actions</h2>
        <div className="flex items-center gap-2">
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Alerts</option>
            <option>Critical</option>
            <option>Warnings</option>
            <option>Info</option>
            <option>Success</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Total Alerts</span>
            <Info className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{alerts.length}</div>
        </div>
        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-red-600">Critical</span>
            <XCircle className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-bold text-red-700">
            {alerts.filter(a => a.type === 'critical').length}
          </div>
        </div>
        <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-yellow-600">Warnings</span>
            <AlertTriangle className="w-4 h-4 text-yellow-500" />
          </div>
          <div className="text-2xl font-bold text-yellow-700">
            {alerts.filter(a => a.type === 'warning').length}
          </div>
        </div>
        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-green-600">Resolved</span>
            <CheckCircle className="w-4 h-4 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-green-700">
            {alerts.filter(a => a.type === 'success').length}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <div key={alert.id} className={`rounded-xl p-4 border ${getAlertBg(alert.type)}`}>
            <div className="flex items-start gap-3">
              {getAlertIcon(alert.type)}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-900">{alert.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Clock className="w-3 h-3" />
                    {alert.timestamp}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2">{alert.message}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-700 bg-white px-3 py-1 rounded-full border border-gray-200">
                    {alert.action}
                  </span>
                  <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


