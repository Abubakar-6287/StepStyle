import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { scrollToTop } from '../utils/helpers';

export default function NotFoundPage() {
  useEffect(() => {
    scrollToTop();
    document.title = '404 - Page Not Found';
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-indigo-600 mb-4">404</h1>
        <p className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Page Not Found</p>
        <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">
          Sorry, the page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition"
          onClick={scrollToTop}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
