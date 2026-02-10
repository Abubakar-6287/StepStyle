import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { scrollToTop } from '../utils/helpers';

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    brand: '',
    color: '',
    size: '',
    priceRange: [0, 20000],
  });
  const [sortBy, setSortBy] = useState('featured');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    scrollToTop();
    document.title = 'Shop - StepStyle';
  }, []);

  // Apply filters and search
  useEffect(() => {
    let result = products;

    // Search filter
    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (filters.category) {
      result = result.filter((p) => p.category === filters.category);
    }

    // Brand filter
    if (filters.brand) {
      result = result.filter((p) => p.brand === filters.brand);
    }

    // Color filter
    if (filters.color) {
      result = result.filter((p) => p.colors.includes(filters.color));
    }

    // Size filter
    if (filters.size) {
      result = result.filter((p) => p.sizes.includes(parseInt(filters.size)));
    }

    // Price range filter
    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.reverse();
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  }, [filters, sortBy, searchQuery]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 sticky top-[112px] z-30 py-4 px-4">
          <div className="flex items-center justify-between gap-4">
            {/* Filter Toggle Button - Mobile */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition flex items-center gap-2"
            >
              <i className="fa-solid fa-sliders"></i>Filters
            </button>

            {/* Results count */}
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Showing <span className="font-bold">{filteredProducts.length}</span> products
            </p>

            {/* Sort dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-white dark:bg-gray-800 border dark:border-gray-700 text-gray-900 dark:text-white rounded cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex gap-4 px-4 py-6">
          {/* Sidebar */}
          <Sidebar onFilterChange={handleFilterChange} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          {/* Products Grid */}
          <main className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-3xl mb-3"><i className="fa-solid fa-magnifying-glass text-gray-400"></i></p>
                <p className="text-gray-600 dark:text-gray-300 text-lg">No products found</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                  Try adjusting your filters or search terms
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
