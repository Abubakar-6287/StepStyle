import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { formatPrice, scrollToTop } from '../utils/helpers';

export default function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartQuantity, cartTotal } = useApp();

  useEffect(() => {
    scrollToTop();
    document.title = 'Shopping Cart - StepStyle';
  }, []);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-6xl mb-4"><i className="fa-solid fa-shopping-cart text-amber-500"></i></p>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Start shopping to add items to your cart
          </p>
          <Link
            to="/products"
            className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition"
            onClick={scrollToTop}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md">
              <div className="p-6 border-b dark:border-gray-800">
                <p className="text-gray-600 dark:text-gray-300">
                  You have <span className="font-bold text-gray-900 dark:text-white">{cart.length}</span> item
                  {cart.length !== 1 ? 's' : ''} in your cart
                </p>
              </div>

              <div className="divide-y dark:divide-gray-800">
                {cart.map((item) => (
                  <div key={item.id} className="p-6">
                    <div className="flex gap-4">
                      {/* Product Image */}
                      <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <Link
                          to={`/product/${item.id}`}
                          className="font-bold text-gray-900 dark:text-white hover:text-indigo-600 block mb-1"
                          onClick={scrollToTop}
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                          {item.brand} | {item.selectedColor} | Size: {item.selectedSize}
                        </p>
                        <p className="font-bold text-gray-900 dark:text-white">
                          {formatPrice(item.price)} each
                        </p>
                      </div>

                      {/* Quantity and Total */}
                      <div className="flex flex-col items-end gap-4">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 border dark:border-gray-700 rounded">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                          >
                            −
                          </button>
                          <span className="w-8 text-center font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                          >
                            +
                          </button>
                        </div>

                        {/* Item Total */}
                        <p className="font-bold text-lg text-gray-900 dark:text-white">
                          {formatPrice(item.price * item.quantity)}
                        </p>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-600 hover:text-red-700 text-sm font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Continue Shopping */}
            <Link
              to="/products"
              className="text-indigo-600 hover:text-indigo-700 font-medium mt-4 inline-block"
              onClick={scrollToTop}
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 sticky top-32">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Order Summary</h2>

              {/* Subtotal */}
              <div className="flex justify-between mb-4 pb-4 border-b dark:border-gray-800">
                <p className="text-gray-600 dark:text-gray-300">Subtotal</p>
                <p className="font-bold text-gray-900 dark:text-white">{formatPrice(cartTotal)}</p>
              </div>

              {/* Delivery Fee */}
              <div className="flex justify-between mb-4 pb-4 border-b dark:border-gray-800">
                <p className="text-gray-600 dark:text-gray-300">Delivery Fee</p>
                <p className="font-bold text-green-600">
                  {cartTotal >= 2000 ? 'FREE' : formatPrice(150)}
                </p>
              </div>

              {/* Tax */}
              <div className="flex justify-between mb-6 pb-6 border-b dark:border-gray-800">
                <p className="text-gray-600 dark:text-gray-300">Tax (5%)</p>
                <p className="font-bold text-gray-900 dark:text-white">
                  {formatPrice(cartTotal * 0.05)}
                </p>
              </div>

              {/* Total */}
              <div className="flex justify-between mb-8">
                <p className="text-lg font-bold text-gray-900 dark:text-white">Total</p>
                <p className="text-2xl font-bold text-indigo-600">
                  {formatPrice(
                    cartTotal + (cartTotal >= 2000 ? 0 : 150) + cartTotal * 0.05
                  )}
                </p>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => {
                  navigate('/checkout');
                  scrollToTop();
                }}
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition mb-3"
              >
                Proceed to Checkout
              </button>

              {/* Continue Shopping */}
              <button
                onClick={() => {
                  navigate('/products');
                  scrollToTop();
                }}
                className="w-full border-2 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white py-3 rounded-lg font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition"
              >
                Continue Shopping
              </button>

              {/* Free Delivery Info */}
              {cartTotal < 2000 && (
                <div className="mt-6 bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                  <p className="text-sm text-blue-900 dark:text-blue-200">
                    Add <span className="font-bold">{formatPrice(2000 - cartTotal)}</span> more to get FREE delivery!
                  </p>
                </div>
              )}

              {/* Applied Offers */}
              <div className="mt-6">
                <details className="cursor-pointer">
                  <summary className="text-sm font-bold text-gray-900 dark:text-white">
                    💝 Applied Offers & Discounts
                  </summary>
                  <ul className="text-sm text-gray-600 dark:text-gray-300 mt-2 space-y-1">
                    <li>✓ Free delivery on orders above ₹2,000</li>
                    <li>✓ Expert authentication guarantee</li>
                    <li>✓ 30-day returns accepted</li>
                  </ul>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
