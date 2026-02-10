import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import ProductCard from '../components/ProductCard';
import { scrollToTop } from '../utils/helpers';

export default function WishlistPage() {
  const { wishlist } = useApp();

  useEffect(() => {
    scrollToTop();
    document.title = 'Wishlist - StepStyle';
  }, []);

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-6xl mb-4"><i className="fa-regular fa-heart text-red-500"></i></p>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Your Wishlist is Empty
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Save your favorite shoes for later
          </p>
          <Link
            to="/products"
            className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition"
            onClick={scrollToTop}
          >
            Explore Shoes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">My Wishlist</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          {wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
