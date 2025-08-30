import React from 'react';
import { motion } from 'framer-motion';

const AboutUs = () => {
  const team = [
    {
      name: "John Doe",
      role: "Lead Developer",
      image: "https://via.placeholder.com/150"
    },
    {
      name: "Jane Smith",
      role: "AI Engineer",
      image: "https://via.placeholder.com/150"
    },
    {
      name: "Mike Johnson",
      role: "UX Designer",
      image: "https://via.placeholder.com/150"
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
          About Us
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-12"
        >
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-6">
            We're building the future of offline development tools, combining the power of AI with 
            modern collaboration features to create a seamless development experience.
          </p>
          <p className="text-gray-600">
            Our platform empowers developers to work efficiently without internet dependency, 
            while maintaining the benefits of modern development tools and AI assistance.
          </p>
        </motion.div>

        <h2 className="text-3xl font-semibold text-center mb-8">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 text-center"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUs; 