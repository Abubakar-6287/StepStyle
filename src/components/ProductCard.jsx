import { Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { formatPrice, getDiscount, renderStars, scrollToTop } from '../utils/helpers';

export default function ProductCard({ product, layout = 'grid' }) {
  const { addToCart, addToWishlist, isInWishlist } = useApp();
  const inWishlist = isInWishlist(product.id);
  const discount = getDiscount(product.originalPrice, product.price);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    addToWishlist(product);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      onClick={scrollToTop}
      className={`group bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden ${
        layout === 'list' ? 'flex' : ''
      }`}
    >
      {/* Image Container */}
      <div
        className={`relative bg-gray-100 dark:bg-gray-700 overflow-hidden ${
          layout === 'list' ? 'w-32 h-32' : 'w-full aspect-square'
        }`}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
            {discount}% OFF
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 p-2 rounded-full transition ${
            inWishlist
              ? 'bg-red-500 text-white'
              : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
          title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <i className={`${inWishlist ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}`}></i>
        </button>

        {/* Stock status */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white font-bold text-sm">
            Out of Stock
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`p-4 flex-1 flex flex-col ${layout === 'list' ? '' : ''}`}>
        {/* Brand */}
        <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
          {product.brand}
        </span>

        {/* Product Name */}
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
          {product.name}
        </h3>

        {/* Colors and Sizes */}
        {layout !== 'list' && (
          <div className="text-xs text-gray-600 dark:text-gray-300 mb-2">
            <p>{product.colors?.length || 0} Colors | {product.sizes?.length || 0} Sizes</p>
          </div>
        )}

        {/* Rating */}
        <div className="flex items-center gap-2 text-xs mb-2">
          <span className="text-yellow-500">{renderStars(product.rating)}</span>
          <span className="text-gray-600 dark:text-gray-400">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Add to cart button */}
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`py-2 w-full rounded transition font-medium text-sm ${
            product.inStock
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {product.inStock ? <><i className="fa-solid fa-shopping-cart mr-1"></i>Add to Cart</> : 'Out of Stock'}
        </button>
      </div>
    </Link>
  );
}
