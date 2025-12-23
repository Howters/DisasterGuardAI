'use client'

import { useState, useEffect } from 'react'
import { CheckCircle, XCircle, Clock, RefreshCw, AlertCircle, GitBranch } from 'lucide-react'

interface Pipeline {
  id: number
  name: string
  status: 'completed' | 'failed' | 'running' | 'retrying'
  lastRun: string
  duration: string
  steps: number
  completedSteps: number
}

export default function PipelineMonitor() {
  const [pipelines, setPipelines] = useState<Pipeline[]>([
    {
      id: 1,
      name: 'Data Ingestion Pipeline',
      status: 'completed',
      lastRun: '2 mins ago',
      duration: '3m 24s',
      steps: 5,
      completedSteps: 5,
    },
    {
      id: 2,
      name: 'ETL Processing Job',
      status: 'running',
      lastRun: 'Now',
      duration: '1m 15s',
      steps: 8,
      completedSteps: 5,
    },
    {
      id: 3,
      name: 'ML Model Training',
      status: 'completed',
      lastRun: '15 mins ago',
      duration: '12m 45s',
      steps: 10,
      completedSteps: 10,
    },
    {
      id: 4,
      name: 'Data Validation',
      status: 'retrying',
      lastRun: '5 mins ago',
      duration: '2m 10s',
      steps: 4,
      completedSteps: 3,
    },
    {
      id: 5,
      name: 'Report Generation',
      status: 'completed',
      lastRun: '8 mins ago',
      duration: '4m 32s',
      steps: 6,
      completedSteps: 6,
    },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setPipelines(prev => prev.map(pipeline => {
        if (pipeline.status === 'running') {
          const newCompletedSteps = Math.min(pipeline.completedSteps + 1, pipeline.steps)
          return {
            ...pipeline,
            completedSteps: newCompletedSteps,
            status: newCompletedSteps === pipeline.steps ? 'completed' : 'running',
          }
        }
        if (pipeline.status === 'retrying') {
          return {
            ...pipeline,
            status: Math.random() > 0.5 ? 'running' : 'retrying',
          }
        }
        return pipeline
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'running':
        return <Clock className="w-5 h-5 text-blue-500 animate-spin" />
      case 'retrying':
        return <RefreshCw className="w-5 h-5 text-yellow-500 animate-spin" />
      default:
        return <AlertCircle className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      completed: 'bg-green-100 text-green-700 border-green-200',
      failed: 'bg-red-100 text-red-700 border-red-200',
      running: 'bg-blue-100 text-blue-700 border-blue-200',
      retrying: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    }
    return `px-3 py-1 rounded-full text-xs font-semibold border ${styles[status as keyof typeof styles]}`
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Pipeline Status Tracker</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
          <div className="text-sm font-medium mb-2">Successful Jobs</div>
          <div className="text-3xl font-bold">
            {pipelines.filter(p => p.status === 'completed').length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
          <div className="text-sm font-medium mb-2">Running</div>
          <div className="text-3xl font-bold">
            {pipelines.filter(p => p.status === 'running').length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-4 text-white">
          <div className="text-sm font-medium mb-2">Auto-Retrying</div>
          <div className="text-3xl font-bold">
            {pipelines.filter(p => p.status === 'retrying').length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white">
          <div className="text-sm font-medium mb-2">Total Pipelines</div>
          <div className="text-3xl font-bold">{pipelines.length}</div>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        {pipelines.map((pipeline) => (
          <div key={pipeline.id} className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                {getStatusIcon(pipeline.status)}
                <div>
                  <h3 className="font-semibold text-gray-900">{pipeline.name}</h3>
                  <p className="text-sm text-gray-600">Last run: {pipeline.lastRun}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">{pipeline.duration}</span>
                <span className={getStatusBadge(pipeline.status)}>
                  {pipeline.status.charAt(0).toUpperCase() + pipeline.status.slice(1)}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-2 mb-2">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    pipeline.status === 'completed' ? 'bg-green-500' :
                    pipeline.status === 'failed' ? 'bg-red-500' :
                    pipeline.status === 'retrying' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${(pipeline.completedSteps / pipeline.steps) * 100}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-600 whitespace-nowrap">
                {pipeline.completedSteps}/{pipeline.steps}
              </span>
            </div>

            {pipeline.status === 'retrying' && (
              <div className="mt-3 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <RefreshCw className="w-4 h-4 text-yellow-600 mt-0.5 animate-spin" />
                  <div className="text-sm text-yellow-800">
                    <span className="font-semibold">AI Auto-Recovery:</span> Job #{pipeline.id} failed, auto-retry initiated (Attempt 2/3)
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-indigo-600" />
          Data Lineage Visualization
        </h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
              <div className="text-xs text-gray-500 mb-1">Source</div>
              <div className="font-semibold text-gray-900">Database A</div>
            </div>
            <div className="text-gray-400">→</div>
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
              <div className="text-xs text-gray-500 mb-1">Transform</div>
              <div className="font-semibold text-gray-900">ETL Process</div>
            </div>
            <div className="text-gray-400">→</div>
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
              <div className="text-xs text-gray-500 mb-1">Validate</div>
              <div className="font-semibold text-gray-900">Data Check</div>
            </div>
            <div className="text-gray-400">→</div>
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
              <div className="text-xs text-gray-500 mb-1">Target</div>
              <div className="font-semibold text-gray-900">Data Warehouse</div>
            </div>
          </div>
        </div>
        <div className="mt-4 text-sm text-gray-600">
          <span className="font-medium text-gray-900">AI Detection:</span> No anomalies detected in data flow
        </div>
      </div>
    </div>
  )
}


