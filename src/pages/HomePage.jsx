import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { scrollToTop } from '../utils/helpers';
import HeroSlider from '../components/HeroSlider';

export default function HomePage() {
  useEffect(() => {
    scrollToTop();
    document.title = 'StepStyle - Premium Shoes Store';
  }, []);

  const featuredProducts = products.slice(0);
  const trendingProducts = products.slice(6);
  // Build hero images array (first 12 unique product images)
  const heroImages = Array.from(new Set(products.map((p) => p.image))).slice(0);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Slider */}
      <section className="py-6 md:py-8">
        <HeroSlider images={heroImages} />
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 dark:bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-3"><i className="fa-solid fa-truck-fast"></i></div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Free Delivery</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">On orders above ₹2,000 nationwide</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3"><i className="fa-solid fa-rotate-left"></i></div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Easy Returns</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">30-day hassle-free return policy</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3"><i className="fa-solid fa-lock"></i></div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Secure Payment</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">100% secure & encrypted checkout</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3"><i className="fa-solid fa-comments"></i></div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">24/7 Support</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Dedicated customer support team</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">Featured Shoes</h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Handpicked selection of premium shoes from top brands
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories Section with images + quick category buttons */}
      <section className="bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Men', key: 'Men' },
              { name: 'Women', key: 'Women' },
              { name: 'Kids', key: 'Kids' },
            ].map((cat) => {
              const sample = products.find((p) => p.category === cat.key) || products[0];
              return (
                <Link
                  key={cat.name}
                  to={`/products?category=${cat.key}`}
                  onClick={scrollToTop}
                  className="group block rounded-lg overflow-hidden shadow-sm bg-white dark:bg-gray-800 hover:shadow-lg transition"
                >
                  <div className="h-44 md:h-56 w-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
                    <img src={sample.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{cat.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Top picks for {cat.name.toLowerCase()}</p>
                    <div className="mt-4 flex gap-2">
                      <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded"><i className="fa-solid fa-store mr-2"></i>Shop {cat.name}</span>
                      <span className="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"><i className="fa-solid fa-bolt mr-2"></i>New Arrivals</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">Trending Now</h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Most popular and bestselling shoes of this season
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Deals Section */}
      <section className="bg-gradient-to-r from-orange-400 to-red-500 text-white py-16 my-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Mega Deals & Discounts</h2>
          <p className="text-lg text-orange-100 mb-8 max-w-2xl mx-auto">
            Save up to 50% on selected shoes this season. Limited time offer!
          </p>
          <Link
            to="/products"
            className="inline-block bg-white text-orange-600 px-8 py-3 rounded-lg font-bold hover:bg-orange-50 transition"
            onClick={scrollToTop}
          >
            View All Deals
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-12">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: 'Rajesh Kumar',
              comment: 'Excellent quality shoes and fast delivery. Highly recommended!',
              rating: 5,
              role: 'Verified Buyer'
            },
            {
              name: 'Priya Sharma',
              comment: 'Great prices and authentic products. Customer service was very helpful.',
              rating: 5,
              role: 'Verified Buyer'
            },
            {
              name: 'Amit Patel',
              comment: 'Best shoe collection I have found. Worth every penny!',
              rating: 5,
              role: 'Verified Buyer'
            },
            {
              name: 'Neha Singh',
              comment: 'Amazing variety and quick shipping. Will definitely order again!',
              rating: 5,
              role: 'Verified Buyer'
            },
            {
              name: 'Vikram Malhotra',
              comment: 'Perfect fit and great quality. The dark mode feature is also nice!',
              rating: 5,
              role: 'Verified Buyer'
            },
            {
              name: 'Sneha Reddy',
              comment: 'Love the personalized recommendations and easy checkout process.',
              rating: 5,
              role: 'Verified Buyer'
            },
          ].map((testimonial, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">{testimonial.name}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>
              <div className="text-yellow-400 mb-3 text-lg">
                {'⭐'.repeat(testimonial.rating)}
              </div>
              <p className="text-gray-600 dark:text-gray-300 italic">
                "{testimonial.comment}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-indigo-600 text-white py-12 my-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4"><i className="fa-solid fa-envelope mr-2"></i>Subscribe to Our Newsletter</h2>
          <p className="text-indigo-100 mb-6">
            Get exclusive deals, new arrivals, and style tips delivered to your inbox.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    // Open user's mail client prefilled to send to site owner
    const to = 'abubkar399@gmail.com';
    const subject = encodeURIComponent('New Subscriber from StepStyle');
    const body = encodeURIComponent(`Please add this subscriber to the list:\n\nEmail: ${email}`);
    const mailto = `mailto:${to}?subject=${subject}&body=${body}`;
    window.location.href = mailto;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setEmail('');
  };

  return (
    <div className="min-h-[120px]">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-3">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 px-4 py-3 rounded bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-800 transition"
          required
        />
        <button type="submit" className="px-8 py-3 bg-indigo-800 hover:bg-indigo-900 rounded font-bold transition hover:scale-105">
          <i className="fa-solid fa-paper-plane mr-2"></i>Subscribe
        </button>
      </form>
      <div className="h-8">
        {sent && (
          <div className="text-sm text-green-200 animate-fade-up">
            <i className="fa-solid fa-check-circle mr-2"></i>Opening your mail client...
          </div>
        )}
        <div className="text-xs text-indigo-200">
          <i className="fa-solid fa-info-circle mr-1"></i>We will receive your email when you confirm the message.
        </div>
      </div>
    </div>
  );
}
