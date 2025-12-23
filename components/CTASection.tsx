'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'
import Link from 'next/link'

const testimonials = [
  {
    company: 'TechCorp Inc.',
    quote: 'DisasterGuard AI reduced our downtime by 95% in the first quarter. The ROI was incredible.',
    author: 'Sarah Johnson',
    role: 'CTO',
    savings: '$250K saved annually',
  },
  {
    company: 'DataStream Solutions',
    quote: 'The predictive alerts caught issues we never would have seen coming. It\'s like having a crystal ball.',
    author: 'Michael Chen',
    role: 'VP of Engineering',
    savings: '99.99% uptime achieved',
  },
  {
    company: 'CloudScale Systems',
    quote: 'Pipeline failures are a thing of the past. The AI learns and adapts to our specific infrastructure.',
    author: 'Emily Rodriguez',
    role: 'Head of DevOps',
    savings: '80% faster recovery',
  },
]

export default function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Prevent IT Disasters and Optimize Your Pipeline?
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12">
            Join thousands of companies that trust DisasterGuard AI to keep their systems running smoothly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link
              href="/dashboard"
              className="group bg-white text-blue-900 px-10 py-5 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-2xl hover:shadow-3xl flex items-center gap-2"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-900 transition-all">
              Book a Demo
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-blue-100">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6"
            >
              <div className="text-green-400 font-bold mb-4">{testimonial.savings}</div>
              <p className="text-white mb-6 italic">"{testimonial.quote}"</p>
              <div className="border-t border-white/20 pt-4">
                <div className="text-white font-bold">{testimonial.author}</div>
                <div className="text-blue-200 text-sm">{testimonial.role}</div>
                <div className="text-blue-300 text-sm font-medium mt-1">{testimonial.company}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


