"use client";
import React from 'react';
import { FiX } from 'react-icons/fi';
import { AnimatePresence, motion } from 'framer-motion';

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
        <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={onClose}
        />
        <motion.div 
             initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
             className="relative bg-white dark:bg-slate-800 rounded-2xl p-8 w-full max-w-lg shadow-2xl z-10"
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-2xl text-gray-500 hover:text-red-500 transition-colors" aria-label="Close">
            <FiX />
          </button>
          <h2 className="text-2xl font-bold mb-4 text-primary">{title}</h2>
          {children}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export const RegisterModal = ({ isOpen, onClose }) => (
  <Modal isOpen={isOpen} onClose={onClose} title="Join Us">
      <p className="mb-6 text-gray-600 dark:text-gray-300">Fill the form below to join our community.</p>
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Submitted!'); onClose(); }}>
          <input type="text" placeholder="Full Name" className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none" required />
          <input type="email" placeholder="Email Address" className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none" required />
          <input type="tel" placeholder="Phone Number" className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none" />
          <button type="submit" className="btn btn-primary w-full flex justify-center items-center">Submit</button>
      </form>
  </Modal>
);

export const InfoModal = ({ isOpen, onClose }) => (
    <Modal isOpen={isOpen} onClose={onClose} title="About Initiative">
        <div className="space-y-4 text-gray-600 dark:text-gray-300">
            <p className="leading-relaxed">The Lifelong Learning Initiative is a step towards a better future. We provide a comprehensive educational environment linking technology and innovation to develop personal and professional skills.</p>
            <ul className="list-disc list-inside space-y-2 bg-gray-50 dark:bg-slate-700/50 p-4 rounded-xl">
                <li>📚 Huge Digital Library</li>
                <li>🎓 Internationally Accredited Certificates</li>
                <li>🤝 Supportive Community of Learners</li>
            </ul>
        </div>
    </Modal>
);

export const CourseModal = ({ isOpen, onClose, course }) => (
    <Modal isOpen={isOpen} onClose={onClose} title={course?.title || ''}>
        <div className="mb-6">
            <p className="text-sm font-bold text-primary mb-2">Duration: {course?.duration}</p>
            <p className="text-gray-600 dark:text-gray-300">Enroll now in <strong>{course?.title}</strong> to start your learning journey. Seats are limited!</p>
        </div>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Enrolled!'); onClose(); }}>
            <input type="text" placeholder="Full Name" className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none" required />
            <input type="email" placeholder="Email Address" className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none" required />
            <button type="submit" className="btn btn-primary w-full flex justify-center items-center">Confirm Enrollment</button>
        </form>
    </Modal>
);
