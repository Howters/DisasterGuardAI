'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { TrendingUp, DollarSign, Activity } from 'lucide-react'

const historicalData = [
  { month: 'Jan', incidents: 12, prevented: 2, downtime: 120 },
  { month: 'Feb', incidents: 10, prevented: 5, downtime: 95 },
  { month: 'Mar', incidents: 8, prevented: 8, downtime: 70 },
  { month: 'Apr', incidents: 6, prevented: 12, downtime: 45 },
  { month: 'May', incidents: 4, prevented: 15, downtime: 30 },
  { month: 'Jun', incidents: 3, prevented: 18, downtime: 20 },
]

const costSavingsData = [
  { period: 'Q1', withoutAI: 45000, withAI: 8000 },
  { period: 'Q2', withoutAI: 52000, withAI: 7500 },
  { period: 'Q3', withoutAI: 48000, withAI: 6800 },
  { period: 'Q4', withoutAI: 55000, withAI: 7200 },
]

const anomalyData = [
  { time: '00:00', detected: 5, resolved: 5 },
  { time: '04:00', detected: 8, resolved: 8 },
  { time: '08:00', detected: 15, resolved: 14 },
  { time: '12:00', detected: 12, resolved: 12 },
  { time: '16:00', detected: 18, resolved: 17 },
  { time: '20:00', detected: 10, resolved: 10 },
]

export default function DataInsights() {
  const [selectedPeriod, setSelectedPeriod] = useState('6months')

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Unlock Deeper Insights with AI-Powered Analytics
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real-time data and predictive analytics to keep you ahead of potential issues.
          </p>
        </motion.div>

        <div className="mb-8 flex justify-center gap-4">
          {['1month', '3months', '6months', '1year'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                selectedPeriod === period
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {period === '1month' && '1 Month'}
              {period === '3months' && '3 Months'}
              {period === '6months' && '6 Months'}
              {period === '1year' && '1 Year'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-500/10 p-3 rounded-xl">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Historical Data Trends</h3>
            </div>
            
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '0.5rem'
                  }} 
                />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="incidents" 
                  stackId="1"
                  stroke="#ef4444" 
                  fill="#ef4444" 
                  fillOpacity={0.6}
                  name="Incidents"
                />
                <Area 
                  type="monotone" 
                  dataKey="prevented" 
                  stackId="2"
                  stroke="#10b981" 
                  fill="#10b981" 
                  fillOpacity={0.6}
                  name="Prevented"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-green-500/10 p-3 rounded-xl">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Anomaly Detection Analytics</h3>
            </div>
            
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={anomalyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '0.5rem'
                  }} 
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="detected" 
                  stroke="#f59e0b" 
                  strokeWidth={3}
                  name="Detected"
                  dot={{ r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="resolved" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  name="Resolved"
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-purple-500/10 p-3 rounded-xl">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Cost Savings Analysis</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={costSavingsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="period" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '0.5rem'
                  }} 
                />
                <Legend />
                <Bar dataKey="withoutAI" fill="#ef4444" name="Without AI" radius={[8, 8, 0, 0]} />
                <Bar dataKey="withAI" fill="#10b981" name="With AI" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 text-white">
                <div className="text-sm font-medium mb-2">Before AI Integration</div>
                <div className="text-4xl font-bold mb-2">$200,000</div>
                <div className="text-sm opacity-90">Annual downtime costs</div>
              </div>

              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                <div className="text-sm font-medium mb-2">After AI Integration</div>
                <div className="text-4xl font-bold mb-2">$29,500</div>
                <div className="text-sm opacity-90">Annual downtime costs</div>
              </div>

              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                <div className="text-sm font-medium mb-2">Total Savings</div>
                <div className="text-4xl font-bold mb-2">$170,500</div>
                <div className="text-sm opacity-90">85% cost reduction</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


