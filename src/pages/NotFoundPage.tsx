import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-industrial-dark text-white flex flex-col items-center justify-center px-6 text-center">
      <p className="text-industrial-yellow text-7xl font-black mb-4">404</p>
      <h1 className="text-2xl md:text-4xl font-bold mb-3">
        الصفحة غير موجودة
      </h1>
      <p className="text-gray-400 mb-8 max-w-md">
        الرابط الذي تبحث عنه غير متاح أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-industrial-yellow text-black font-bold px-6 py-3 rounded-xl hover:bg-yellow-400 transition-colors"
      >
        <ArrowRight size={18} />
        <span>العودة للرئيسية</span>
      </Link>
    </div>
  );
};

export default NotFoundPage;
