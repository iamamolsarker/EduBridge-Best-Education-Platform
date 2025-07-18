import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white mt-8">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Logo / Brand */}
        <div className="text-2xl font-bold">EduBridge</div>

        {/* Links */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-sm">
          <a href="/" className="hover:underline">Home</a>
          <a href="/study-sessions" className="hover:underline">All Session</a>
          <a href="/all-tutor" className="hover:underline">All Tutor</a>
          <a href="/dashboard" className="hover:underline">Dashboard</a>
        </div>
      </div>

      <div className="border-t border-white border-opacity-20">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-xs text-white/80">
          &copy; {new Date().getFullYear()} EduBridge. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
