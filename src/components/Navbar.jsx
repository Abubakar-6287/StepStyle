import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { scrollToTop } from '../utils/helpers';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout, isDarkMode, toggleDarkMode, cart, wishlist, searchQuery, setSearchQuery } = useApp();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showMiniCart, setShowMiniCart] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const dropdownItems = {
    about: [
      { label: 'About Us', href: '/' },
      { label: 'Our Story', href: '/' },
      { label: 'Careers', href: '/' },
    ],
    support: [
      { label: 'Contact Us', href: '/' },
      { label: 'FAQ', href: '/' },
      { label: '24/7 Support', href: '/' },
    ],
    policies: [
      { label: 'Privacy Policy', href: '/' },
      { label: 'Return Policy', href: '/' },
      { label: 'Payment Methods', href: '/' },
      { label: 'Shipping Info', href: '/' },
    ],
  };

  return (
    <nav className="sticky top-0 z-40 bg-white dark:bg-gray-900 shadow-lg">
      {/* Top promotional bar */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white text-xs md:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <p><i className="fa-solid fa-truck-fast mr-2"></i>Free shipping on orders above ₹2,000 | 30-day returns</p>
        </div>
      </div>

      {/* Main navbar */}
      <div className="max-w-full px-4 py-3">
        <div className="flex items-center justify-between gap-2 md:gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-xl md:text-2xl font-bold text-gray-900 dark:text-white hover:text-indigo-600 transition flex-shrink-0"
            onClick={scrollToTop}
          >
            <span className="text-2xl md:text-3xl"><i className="fa-solid fa-shoe-prints"></i></span>
            <span className="hidden sm:inline">StepStyle</span>
          </Link>

          {/* Search bar - hidden on mobile */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2 flex-1 max-w-sm hover:shadow-md transition"
          >
            <input
              type="text"
              placeholder="Search shoes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent w-full text-gray-900 dark:text-white placeholder-gray-500 outline-none text-sm"
            />
            <button type="submit" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </form>

          {/* Navigation & Right icons */}
          <div className="flex items-center gap-1 md:gap-2">
            {/* Desktop Navigation Dropdowns */}
            <div className="hidden lg:flex items-center gap-1">
              {/* About Dropdown */}
              <div className="relative group">
                <button className="px-3 py-2 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition text-sm font-medium flex items-center gap-1">
                  <i className="fa-solid fa-circle-info"></i> About
                </button>
                <div className="hidden group-hover:block absolute left-0 mt-0 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 animate-in">
                  {dropdownItems.about.map((item, i) => (
                    <Link key={i} to={item.href} className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition text-sm">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Services Dropdown */}
              <div className="relative group">
                <button className="px-3 py-2 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition text-sm font-medium flex items-center gap-1">
                  <i className="fa-solid fa-concierge-bell"></i> Services
                </button>
                <div className="hidden group-hover:block absolute left-0 mt-0 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 animate-in">
                  {dropdownItems.support.map((item, i) => (
                    <Link key={i} to={item.href} className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition text-sm">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Policies Dropdown */}
              <div className="relative group">
                <button className="px-3 py-2 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition text-sm font-medium flex items-center gap-1">
                  <i className="fa-solid fa-shield"></i> Policies
                </button>
                <div className="hidden group-hover:block absolute left-0 mt-0 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 animate-in">
                  {dropdownItems.policies.map((item, i) => (
                    <Link key={i} to={item.href} className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition text-sm">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Dark mode toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition hover:scale-110"
              title="Toggle Dark Mode"
            >
              <i className={`fa-solid text-lg ${isDarkMode ? 'fa-sun text-yellow-500' : 'fa-moon text-blue-600'}`}></i>
            </button>
            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition hover:text-red-600 dark:hover:text-red-400 hover:scale-110"
              title="Wishlist"
              onClick={scrollToTop}
            >
              <i className="fa-solid fa-heart text-lg"></i>
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 text-xs bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart - relative to show dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowMiniCart(!showMiniCart)}
                className="relative p-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition hover:text-amber-600 dark:hover:text-amber-400 hover:scale-110"
                title="Cart"
              >
                <i className="fa-solid fa-shopping-cart text-lg"></i>
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 text-xs bg-amber-500 text-white rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {cart.length}
                  </span>
                )}
              </button>

              {/* Mini cart dropdown */}
              {showMiniCart && (
                <div className="absolute right-0 mt-2 w-80 max-w-[90vw] bg-white dark:bg-gray-800 rounded-lg shadow-xl border dark:border-gray-700 animate-in">
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-3"><i className="fa-solid fa-cart-shopping mr-2"></i>Shopping Cart</h3>
                    {cart.length === 0 ? (
                      <p className="text-gray-600 dark:text-gray-300 text-sm">Your cart is empty</p>
                    ) : (
                      <>
                        <div className="space-y-2 max-h-64 overflow-y-auto mb-3">
                          {cart.map((item) => (
                            <div key={item.id} className="flex gap-2 border-b dark:border-gray-700 pb-2">
                              <img src={item.image} alt={item.name} className="w-12 h-12 rounded object-cover" />
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</p>
                                <p className="text-xs text-gray-600 dark:text-gray-300">
                                  ₹{item.price} × {item.quantity}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                        <Link
                          to="/cart"
                          className="block text-center bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition text-sm font-medium"
                          onClick={() => setShowMiniCart(false)}
                        >
                          View Full Cart
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="lg:hidden p-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
            >
              <i className={`fa-solid text-lg ${showMobileMenu ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        <form onSubmit={handleSearch} className="lg:hidden mt-3 bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2 flex">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent w-full text-gray-900 dark:text-white placeholder-gray-500 outline-none text-sm"
          />
          <button type="submit" className="text-gray-600 dark:text-gray-300">
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </form>

        {/* Mobile Expandable Menu */}
        {showMobileMenu && (
          <div className="lg:hidden mt-3 pb-3 border-t dark:border-gray-700 space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
            {/* Navigation Links with Dropdowns */}
            <div className="space-y-2">
              {/* About */}
              <div>
                <button
                  onClick={() => toggleDropdown('about')}
                  className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition flex items-center justify-between font-medium"
                >
                  <span><i className="fa-solid fa-circle-info mr-2"></i>About</span>
                  <i className={`fa-solid fa-chevron-down transition-transform ${openDropdown === 'about' ? 'rotate-180' : ''}`}></i>
                </button>
                {openDropdown === 'about' && (
                  <div className="bg-gray-50 dark:bg-gray-800 space-y-1 pl-4 rounded">
                    {dropdownItems.about.map((item, i) => (
                      <Link key={i} to={item.href} className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Services */}
              <div>
                <button
                  onClick={() => toggleDropdown('support')}
                  className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition flex items-center justify-between font-medium"
                >
                  <span><i className="fa-solid fa-concierge-bell mr-2"></i>Services</span>
                  <i className={`fa-solid fa-chevron-down transition-transform ${openDropdown === 'support' ? 'rotate-180' : ''}`}></i>
                </button>
                {openDropdown === 'support' && (
                  <div className="bg-gray-50 dark:bg-gray-800 space-y-1 pl-4 rounded">
                    {dropdownItems.support.map((item, i) => (
                      <Link key={i} to={item.href} className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Policies */}
              <div>
                <button
                  onClick={() => toggleDropdown('policies')}
                  className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition flex items-center justify-between font-medium"
                >
                  <span><i className="fa-solid fa-shield mr-2"></i>Policies</span>
                  <i className={`fa-solid fa-chevron-down transition-transform ${openDropdown === 'policies' ? 'rotate-180' : ''}`}></i>
                </button>
                {openDropdown === 'policies' && (
                  <div className="bg-gray-50 dark:bg-gray-800 space-y-1 pl-4 rounded">
                    {dropdownItems.policies.map((item, i) => (
                      <Link key={i} to={item.href} className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <hr className="my-2 dark:border-gray-700" />

            {/* Shopping Links */}
            <Link
              to="/products"
              className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
              onClick={() => {
                setShowMobileMenu(false);
                scrollToTop();
              }}
            >
              <i className="fa-solid fa-shop mr-2"></i>Shop All
            </Link>

            {/* Auth Links */}
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
                  onClick={() => {
                    setShowMobileMenu(false);
                    scrollToTop();
                  }}
                >
                  <i className="fa-solid fa-user mr-2"></i>Hi, {user.name}
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setShowMobileMenu(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
                >
                  <i className="fa-solid fa-sign-out-alt mr-2"></i>Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
                  onClick={() => {
                    setShowMobileMenu(false);
                    scrollToTop();
                  }}
                >
                  <i className="fa-solid fa-sign-in-alt mr-2"></i>Login
                </Link>
                <Link
                  to="/signup"
                  className="block px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition font-medium"
                  onClick={() => {
                    setShowMobileMenu(false);
                    scrollToTop();
                  }}
                >
                  <i className="fa-solid fa-user-plus mr-2"></i>Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
