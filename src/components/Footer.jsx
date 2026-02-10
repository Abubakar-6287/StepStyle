import { Link } from 'react-router-dom';
import { scrollToTop } from '../utils/helpers';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <i className="fa-solid fa-shoe text-2xl"></i>
              StepStyle
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Your premium destination for authentic shoes from top brands like Nike, Adidas, Puma, and more.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition text-lg" aria-label="Facebook">
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a href="#" className="hover:text-white transition text-lg" aria-label="Twitter">
                <i className="fa-brands fa-x-twitter"></i>
              </a>
              <a href="#" className="hover:text-white transition text-lg" aria-label="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-bold mb-4">Shop</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/products?category=Men"
                  className="text-sm hover:text-white transition"
                  onClick={scrollToTop}
                >
                  Men's Shoes
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Women"
                  className="text-sm hover:text-white transition"
                  onClick={scrollToTop}
                >
                  Women's Shoes
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Kids"
                  className="text-sm hover:text-white transition"
                  onClick={scrollToTop}
                >
                  Kids' Shoes
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Sports"
                  className="text-sm hover:text-white transition"
                  onClick={scrollToTop}
                >
                  Sports Shoes
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-4">Support</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm hover:text-white transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-white transition">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-white transition">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-white transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-white transition">
                  Track Order
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-4">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-3">
              Subscribe to get exclusive offers and updates on new arrivals.
            </p>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-gray-800 text-white px-3 py-2 rounded border border-gray-700 focus:border-indigo-600 outline-none text-sm"
                required
              />
              <button
                type="submit"
                className="bg-indigo-600 text-white px-3 py-2 rounded hover:bg-indigo-700 transition text-sm font-medium"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* Services */}
            <div className="flex items-center gap-4">
              <i className="fa-solid fa-truck text-3xl text-indigo-400"></i>
              <div>
                <h5 className="font-semibold text-white">Free Delivery</h5>
                <p className="text-sm text-gray-400">On orders above ₹2,000</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <i className="fa-solid fa-arrow-rotate-left text-3xl text-indigo-400"></i>
              <div>
                <h5 className="font-semibold text-white">Easy Returns</h5>
                <p className="text-sm text-gray-400">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <i className="fa-solid fa-lock text-3xl text-indigo-400"></i>
              <div>
                <h5 className="font-semibold text-white">Secure Payment</h5>
                <p className="text-sm text-gray-400">100% secure checkout</p>
              </div>
            </div>
          </div>

          {/* Links and Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-gray-800 pt-6">
            <div className="flex gap-4 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition">
                Terms & Conditions
              </a>
              <a href="#" className="hover:text-white transition">
                Accessibility
              </a>
            </div>
            <p className="text-sm text-gray-400">
              © {currentYear} StepStyle. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
