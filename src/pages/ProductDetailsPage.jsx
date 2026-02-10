import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { formatPrice, getDiscount, renderStars, scrollToTop } from '../utils/helpers';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToWishlist, isInWishlist, addToRecentlyViewed } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);

  const product = products.find((p) => p.id === parseInt(id));
  const inWishlist = isInWishlist(parseInt(id));

  useEffect(() => {
    if (product) {
      scrollToTop();
      addToRecentlyViewed(product);
      document.title = `${product.name} - StepStyle`;
      if (product.colors.length > 0) setSelectedColor(product.colors[0]);
      if (product.sizes.length > 0) setSelectedSize(product.sizes[0]);
    }
  }, [id, product, addToRecentlyViewed]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-3xl mb-4">❌</p>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Product Not Found</h1>
          <Link
            to="/products"
            className="text-indigo-600 hover:text-indigo-700 font-medium"
            onClick={scrollToTop}
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const discount = getDiscount(product.originalPrice, product.price);
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addToCart({
      ...product,
      selectedColor,
      selectedSize,
      quantity,
    });
    alert('✅ Added to cart!');
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4 text-sm">
        <div className="flex gap-2 text-gray-600 dark:text-gray-400">
          <Link to="/" className="hover:text-indigo-600" onClick={scrollToTop}>
            Home
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-indigo-600" onClick={scrollToTop}>
            Products
          </Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white font-medium">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            {/* Main Image */}
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg mb-4 overflow-hidden">
              <img
                src={product.images?.[selectedImage] || product.image}
                alt={product.name}
                className="w-full h-full object-cover aspect-square"
              />
            </div>

            {/* Thumbnail Images */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 rounded border-2 overflow-hidden transition ${
                      selectedImage === idx
                        ? 'border-indigo-600'
                        : 'border-gray-300 dark:border-gray-700 hover:border-gray-400'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="flex flex-col">
            {/* Brand and Name */}
            <span className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-2">
              {product.brand}
            </span>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl text-yellow-500">{renderStars(product.rating)}</span>
              <span className="text-gray-600 dark:text-gray-300">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-bold text-gray-900 dark:text-white">
                {formatPrice(product.price)}
              </span>
              <span className="text-xl text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
              {discount > 0 && (
                <span className="bg-red-500 text-white px-3 py-1 rounded font-bold text-sm">
                  Save {discount}%
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              {product.inStock ? (
                <p className="text-green-600 font-semibold">✅ In Stock</p>
              ) : (
                <p className="text-red-600 font-semibold">❌ Out of Stock</p>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">{product.description}</p>

            {/* Material */}
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              <span className="font-semibold text-gray-900 dark:text-white">Material:</span> {product.material}
            </p>

            {/* Color Selection */}
            <div className="mb-6">
              <label className="font-semibold text-gray-900 dark:text-white block mb-3">
                Select Color:
              </label>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded border-2 transition ${
                      selectedColor === color ? 'border-gray-900 dark:border-white' : 'border-gray-300 dark:border-gray-600'
                    }`}
                    style={{ backgroundColor: color.toLowerCase() }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <label className="font-semibold text-gray-900 dark:text-white block mb-3">
                Select Size:
              </label>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 border-2 rounded font-bold transition ${
                      selectedSize === size
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:border-indigo-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <label className="font-semibold text-gray-900 dark:text-white block mb-3">
                Quantity:
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border-2 border-gray-300 dark:border-gray-600 rounded text-bold"
                >
                  −
                </button>
                <span className="text-lg font-bold w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border-2 border-gray-300 dark:border-gray-600 rounded font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 py-4 rounded-lg font-bold text-lg transition ${
                  product.inStock
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <i className="fa-solid fa-shopping-cart mr-2"></i>Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className={`flex-1 py-4 rounded-lg font-bold text-lg transition ${
                  product.inStock
                    ? 'bg-amber-500 text-white hover:bg-amber-600 active:scale-95'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <i className="fa-solid fa-credit-card mr-2"></i>Buy Now
              </button>
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => addToWishlist(product)}
              className={`py-3 border-2 rounded-lg font-bold transition flex items-center justify-center gap-2 ${
                inWishlist
                  ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400 border-red-600'
                  : 'border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:border-red-600'
              }`}
            >
              <i className={`fa-${inWishlist ? 'solid' : 'regular'} fa-heart`}></i>
              {inWishlist ? 'Saved to Wishlist' : 'Save to Wishlist'}
            </button>

            {/* Trust Badges */}
            <div className="mt-8 pt-8 border-t dark:border-gray-800">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl mb-2"><i className="fa-solid fa-check text-green-500"></i></p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">100% Authentic</p>
                </div>
                <div>
                  <p className="text-2xl mb-2"><i className="fa-solid fa-lock text-blue-500"></i></p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Secure Payment</p>
                </div>
                <div>
                  <p className="text-2xl mb-2"><i className="fa-solid fa-arrow-rotate-left text-amber-500"></i></p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Easy Returns</p>
                </div>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="mt-8 bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
              <p className="text-sm text-blue-900 dark:text-blue-200">
                <span className="font-bold"><i className="fa-solid fa-box mr-1"></i>Free Delivery:</span> On orders above ₹2,000 | <span className="font-bold">30-day returns</span>
              </p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="mb-16 border-t dark:border-gray-800 pt-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Customer Reviews</h2>
          <div className="space-y-4">
            {[
              {
                name: 'Vikram Singh',
                rating: 5,
                comment: 'Excellent quality and very comfortable. Exactly as described.',
              },
              {
                name: 'Meena Verma',
                rating: 4,
                comment: 'Good shoes, fast delivery. Slightly tight fit but overall happy.',
              },
              {
                name: 'Arjun Negi',
                rating: 5,
                comment: 'Best purchase! Highly recommended.',
              },
            ].map((review, idx) => (
              <div key={idx} className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-bold text-gray-900 dark:text-white">{review.name}</p>
                  <span className="text-yellow-400">{'⭐'.repeat(review.rating)}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">{review.comment}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="border-t dark:border-gray-800 pt-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
