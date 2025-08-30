import React from 'react'
import { Navbar } from '../components/Nav_bar';
import { Bganimation } from './Bganimation';
import { motion } from 'framer-motion';

export const Home_Page = () => {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <div className="absolute inset-0 z-0">
        <Bganimation />
      </div>
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">Transform Your Work with </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-500">
              AI Tools
            </span>
          </h1>

          <p className="text-gray-300 text-xl mb-8 max-w-2xl mx-auto">
            Discover our suite of AI-powered tools designed to enhance productivity,
            creativity, and decision-making capabilities.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full text-white font-semibold text-lg shadow-lg hover:shadow-purple-500/50 transition-shadow"
            >
              Get Started Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-purple-500 rounded-full text-white font-semibold text-lg hover:bg-purple-500/10 transition-colors"
            >
              Learn More
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
