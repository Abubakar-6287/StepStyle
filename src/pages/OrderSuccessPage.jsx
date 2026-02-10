import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { scrollToTop } from '../utils/helpers';

export default function OrderSuccessPage() {
  const location = useLocation();
  const order = location.state?.order;

  useEffect(() => {
    scrollToTop();
    document.title = 'Order Confirmed - StepStyle';
  }, []);

  if (!order) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-6xl mb-4">❌</p>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Something went wrong
          </h1>
          <Link
            to="/"
            className="text-indigo-600 hover:text-indigo-700 font-medium"
            onClick={scrollToTop}
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-950 dark:to-gray-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-lg shadow-xl p-8 text-center">
        {/* Success Icon */}
        <div className="text-6xl mb-4">✅</div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Order Confirmed!
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">
          Thank you for shopping with StepStyle
        </p>

        {/* Order Details */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 mb-8 text-left">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">Order ID</p>
              <p className="font-bold text-gray-900 dark:text-white text-lg">{order.id}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">Total Items</p>
              <p className="font-bold text-gray-900 dark:text-white text-lg">{order.items.length}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">Payment Method</p>
              <p className="font-bold text-gray-900 dark:text-white text-lg capitalize">
                {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod.toUpperCase()}
              </p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">Total Amount</p>
              <p className="font-bold text-indigo-600 text-lg">₹{order.amount.toLocaleString()}</p>
            </div>
          </div>

          {/* Customer Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 pb-8 border-b dark:border-gray-700">
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">Delivery Address</h3>
              <p className="text-gray-600 dark:text-gray-300">
                {order.customer.name}<br/>
                {order.customer.address}<br/>
                {order.customer.city}, {order.customer.state} {order.customer.pincode}
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">Contact Information</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Email: {order.customer.email}<br/>
                Phone: {order.customer.phone}
              </p>
            </div>
          </div>

          {/* Items */}
          <h3 className="font-bold text-gray-900 dark:text-white mb-4 text-left">Order Items</h3>
          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center p-3 bg-white dark:bg-gray-700 rounded">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {item.selectedColor} | Size {item.selectedSize} × {item.quantity}
                  </p>
                </div>
                <p className="font-bold text-gray-900 dark:text-white">
                  ₹{(item.price * item.quantity).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6 mb-8 text-left">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4">What's Next?</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300 text-sm">
            <li>✓ You'll receive an order confirmation email shortly</li>
            <li>✓ Your order will be packed and shipped within 24 hours</li>
            <li>✓ You'll get a tracking link via SMS/Email</li>
            <li>✓ Delivery typically takes 3-5 business days</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 md:space-y-0 md:space-x-4 md:flex md:justify-center">
          <Link
            to="/products"
            className="block md:inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition text-center"
            onClick={scrollToTop}
          >
            Continue Shopping
          </Link>
          <Link
            to="/"
            className="block md:inline-block border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-lg font-bold hover:bg-indigo-50 dark:hover:bg-indigo-900 transition text-center"
            onClick={scrollToTop}
          >
            Back to Home
          </Link>
        </div>

        {/* Contact Support */}
        <div className="mt-8 pt-8 border-t dark:border-gray-700">
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Need help? <a href="#" className="text-indigo-600 hover:text-indigo-700 font-bold">Contact Support</a>
          </p>
        </div>
      </div>
    </div>
  );
}
