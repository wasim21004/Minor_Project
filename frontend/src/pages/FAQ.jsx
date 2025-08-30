import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
  const faqs = [
    {
      question: "How does the offline AI code generation work?",
      answer: "Our platform uses local AI models powered by Ollama to generate code from natural language prompts, all without requiring an internet connection."
    },
    {
      question: "Can multiple users collaborate in real-time?",
      answer: "Yes, the platform supports real-time collaboration over LAN, allowing multiple users to work on the same codebase simultaneously."
    },
    {
      question: "What kind of 3D visualizations are supported?",
      answer: "We support various types of software design visualizations, including architecture diagrams, flow charts, and custom 3D models using Three.js."
    },
    {
      question: "Is there a limit to the number of users in a collaboration session?",
      answer: "The number of concurrent users depends on your plan. Basic plans support up to 3 users, while Pro and Enterprise plans support more."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-white to-purple-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center text-gray-900 mb-12"
        >
          Frequently Asked Questions
        </motion.h1>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <button
                className="w-full text-left flex justify-between items-center"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className="text-xl font-semibold">{faq.question}</h3>
                <span className="text-purple-600">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-4 text-gray-600">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ; 