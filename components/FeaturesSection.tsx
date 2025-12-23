'use client'

import { motion } from 'framer-motion'
import { 
  Shield, 
  Bell, 
  GitBranch, 
  Brain, 
  BarChart3, 
  Zap 
} from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Proactive Incident Detection',
    description: 'Detect anomalies in both IT infrastructure and data pipelines before they escalate.',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
  },
  {
    icon: Bell,
    title: 'Predictive Alerts & Automated Recovery',
    description: 'Get real-time alerts and automated responses to prevent downtime.',
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
  },
  {
    icon: GitBranch,
    title: 'AI-Powered Pipeline Management',
    description: 'Automatically fix issues in data pipelines to ensure smooth data flow without manual intervention.',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
  },
  {
    icon: Brain,
    title: 'Continuous Learning',
    description: 'The more you use the platform, the better the AI gets at preventing and recovering from IT disasters.',
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
  },
  {
    icon: BarChart3,
    title: 'Visualization Dashboard',
    description: 'See real-time data on system health and pipeline status with predictive insights.',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-500/10',
  },
  {
    icon: Zap,
    title: 'Instant Auto-Scaling',
    description: 'Automatically scale resources based on predicted load and system requirements.',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features for Complete Protection
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to prevent IT disasters and keep your systems running smoothly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`${feature.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-8 h-8 ${feature.color}`} />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


