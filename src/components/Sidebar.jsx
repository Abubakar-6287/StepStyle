import { useState, useEffect } from 'react';

export default function Sidebar({ onFilterChange, isOpen, onClose }) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [priceRange, setPriceRange] = useState([0, 20000]);

  const categories = ['Men', 'Women', 'Kids', 'Sports', 'Casual'];
  const brands = ['Nike', 'Adidas', 'Puma', 'Reebok', 'Bata'];
  const colors = ['Black', 'White', 'Red', 'Blue', 'Green', 'Gray', 'Navy'];
  const sizes = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

  const handleReset = () => {
    setSelectedCategory('');
    setSelectedBrand('');
    setSelectedColor('');
    setSelectedSize('');
    setPriceRange([0, 20000]);
    onFilterChange({
      category: '',
      brand: '',
      color: '',
      size: '',
      priceRange: [0, 20000],
    });
  };

  useEffect(() => {
    onFilterChange({
      category: selectedCategory,
      brand: selectedBrand,
      color: selectedColor,
      size: selectedSize,
      priceRange,
    });
  }, [selectedCategory, selectedBrand, selectedColor, selectedSize, priceRange]);

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:relative top-0 left-0 h-screen md:h-auto w-64 bg-white dark:bg-gray-900 border-r dark:border-gray-800 overflow-y-auto transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } z-40 md:z-0`}
      >
        <div className="p-6">
          {/* Close button for mobile */}
          <button
            onClick={onClose}
            className="md:hidden mb-4 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-2xl"
          >
            ✕
          </button>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Filters</h2>

          {/* Category */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Category</h3>
            <div className="space-y-2">
              {categories.map((cat) => (
                <label key={cat} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value={cat}
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(selectedCategory === cat ? '' : cat)}
                    className="w-4 h-4"
                  />
                  <span className="text-gray-600 dark:text-gray-300 text-sm">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Brand */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Brand</h3>
            <div className="space-y-2">
              {brands.map((brand) => (
                <label key={brand} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="brand"
                    value={brand}
                    checked={selectedBrand === brand}
                    onChange={() => setSelectedBrand(selectedBrand === brand ? '' : brand)}
                    className="w-4 h-4"
                  />
                  <span className="text-gray-600 dark:text-gray-300 text-sm">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Color */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Color</h3>
            <div className="flex flex-wrap gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(selectedColor === color ? '' : color)}
                  className={`w-8 h-8 rounded border-2 transition ${
                    selectedColor === color ? 'border-indigo-600' : 'border-gray-300 dark:border-gray-600'
                  }`}
                  style={{
                    backgroundColor: color.toLowerCase(),
                  }}
                  title={color}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Size</h3>
            <div className="grid grid-cols-4 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(selectedSize === size ? '' : size)}
                  className={`py-2 px-3 border rounded transition text-sm font-medium ${
                    selectedSize === size
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-indigo-600'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Price Range</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-600 dark:text-gray-300">Min: ₹{priceRange[0]}</label>
                <input
                  type="range"
                  min="0"
                  max="20000"
                  value={priceRange[0]}
                  onChange={(e) => {
                    const newMin = parseInt(e.target.value);
                    if (newMin <= priceRange[1]) {
                      setPriceRange([newMin, priceRange[1]]);
                    }
                  }}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 dark:text-gray-300">Max: ₹{priceRange[1]}</label>
                <input
                  type="range"
                  min="0"
                  max="20000"
                  value={priceRange[1]}
                  onChange={(e) => {
                    const newMax = parseInt(e.target.value);
                    if (newMax >= priceRange[0]) {
                      setPriceRange([priceRange[0], newMax]);
                    }
                  }}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Reset button */}
          <button
            onClick={handleReset}
            className="w-full py-2 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white rounded hover:bg-gray-300 dark:hover:bg-gray-700 transition text-sm font-medium"
          >
            Reset Filters
          </button>
        </div>
      </aside>
    </>
  );
}
