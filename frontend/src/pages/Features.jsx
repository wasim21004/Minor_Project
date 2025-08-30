import React from 'react';
import { motion } from 'framer-motion';

const Features = () => {
  const features = [
    {
      title: "Offline AI Code Generation",
      description: "Generate code from natural language using local AI models",
      icon: "🤖"
    },
    {
      title: "LAN Collaboration",
      description: "Real-time code sharing and editing over local network",
      icon: "👥"
    },
    {
      title: "3D Visualization",
      description: "Interactive SD model visualization with Three.js",
      icon: "🎨"
    },
    {
      title: "Local AI Processing",
      description: "Built-in image processing without internet",
      icon: "🖼️"
    }
  ];

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center text-gray-900 mb-12"
        >
          Platform Features
        </motion.h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features; 