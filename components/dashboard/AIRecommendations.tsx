'use client'

import { useState, useEffect } from 'react'
import { Brain, TrendingUp, Zap, Database, Settings, ChevronRight } from 'lucide-react'

interface Recommendation {
  id: number
  type: 'optimization' | 'scaling' | 'security' | 'performance'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  action: string
}

export default function AIRecommendations() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([
    {
      id: 1,
      type: 'optimization',
      title: 'Increase Memory Allocation',
      description: 'Server memory usage trending upward. Recommend increasing allocation on Server X by 20%.',
      impact: 'high',
      action: 'Auto-scale now',
    },
    {
      id: 2,
      type: 'performance',
      title: 'Optimize Database Queries',
      description: 'Detected slow queries in production database. Optimization could reduce response time by 40%.',
      impact: 'high',
      action: 'Review queries',
    },
    {
      id: 3,
      type: 'scaling',
      title: 'Enable Auto-Scaling',
      description: 'Traffic patterns suggest enabling auto-scaling during peak hours (9 AM - 5 PM).',
      impact: 'medium',
      action: 'Configure',
    },
    {
      id: 4,
      type: 'security',
      title: 'Update Security Patches',
      description: 'Critical security updates available for 3 services. Recommend immediate deployment.',
      impact: 'high',
      action: 'Update now',
    },
  ])

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'low':
        return 'bg-green-100 text-green-700 border-green-200'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'optimization':
        return <TrendingUp className="w-4 h-4" />
      case 'scaling':
        return <Zap className="w-4 h-4" />
      case 'security':
        return <Settings className="w-4 h-4" />
      case 'performance':
        return <Database className="w-4 h-4" />
      default:
        return <Brain className="w-4 h-4" />
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-3 rounded-xl">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">AI Recommendations</h2>
          <p className="text-sm text-gray-600">Smart suggestions to optimize your system</p>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-semibold text-blue-900">AI Learning Active</span>
        </div>
        <p className="text-xs text-blue-700">
          The AI is continuously analyzing your system patterns and improving recommendations.
        </p>
      </div>

      <div className="space-y-4 mb-6">
        {recommendations.map((rec) => (
          <div key={rec.id} className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start gap-3 mb-3">
              <div className="bg-white p-2 rounded-lg border border-gray-200 group-hover:border-blue-300 transition-colors">
                {getTypeIcon(rec.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-900 text-sm">{rec.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${getImpactColor(rec.impact)}`}>
                    {rec.impact}
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{rec.description}</p>
              </div>
            </div>
            
            <button className="w-full bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 group-hover:gap-3">
              {rec.action}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 pt-4">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-green-900">System Health Score</span>
            <span className="text-2xl font-bold text-green-600">92%</span>
          </div>
          <div className="bg-white rounded-full h-2 mb-2">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{ width: '92%' }}></div>
          </div>
          <p className="text-xs text-green-700">
            Excellent! Your system is performing optimally.
          </p>
        </div>
      </div>
    </div>
  )
}


