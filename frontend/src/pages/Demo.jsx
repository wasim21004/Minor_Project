import React from 'react';
import { motion } from 'framer-motion';

const Demo = () => {
  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center text-gray-900 mb-12"
        >
          Platform Demo
        </motion.h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-semibold mb-4">Live Demo</h2>
            <div className="aspect-video bg-gray-100 rounded-lg mb-4">
              {/* Add your demo video or interactive demo here */}
            </div>
            <p className="text-gray-600">
              Experience our platform's capabilities in real-time.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-semibold mb-4">Key Features Demo</h2>
            <ul className="space-y-4">
              <li className="flex items-center">
                <span className="text-purple-600 mr-2">✓</span>
                Code Generation
              </li>
              <li className="flex items-center">
                <span className="text-purple-600 mr-2">✓</span>
                Real-time Collaboration
              </li>
              <li className="flex items-center">
                <span className="text-purple-600 mr-2">✓</span>
                3D Visualization
              </li>
              <li className="flex items-center">
                <span className="text-purple-600 mr-2">✓</span>
                Local AI Processing
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Demo; 