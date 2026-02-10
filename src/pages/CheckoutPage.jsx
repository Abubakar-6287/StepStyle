import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { formatPrice, scrollToTop } from '../utils/helpers';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, user, cartTotal } = useApp();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    scrollToTop();
    document.title = 'Checkout - StepStyle';

    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateStep1 = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Invalid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, '')))
      newErrors.phone = 'Invalid phone number';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};

    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';
    else if (!/^\d{6}$/.test(formData.pincode))
      newErrors.pincode = 'Invalid pincode (6 digits)';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = () => {
    if (!validateStep2()) return;

    // Create order summary
    const order = {
      id: `ORD-${Date.now()}`,
      items: cart,
      customer: formData,
      paymentMethod,
      amount: cartTotal + (cartTotal >= 2000 ? 0 : 150) + cartTotal * 0.05,
      date: new Date().toISOString(),
    };

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Show success and navigate
    alert('✅ Order placed successfully!');
    navigate('/order-success', { state: { order } });
  };

  const deliveryFee = cartTotal >= 2000 ? 0 : 150;
  const tax = cartTotal * 0.05;
  const total = cartTotal + deliveryFee + tax;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {/* Step Indicator */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step >= 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                1
              </div>
              <div className={`h-1 flex-1 ${step >= 2 ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
              <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step >= 2 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                2
              </div>
              <div className={`h-1 flex-1 ${step >= 3 ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
              <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step >= 3 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                3
              </div>
            </div>

            {/* Step 1: Contact Information */}
            {step === 1 && (
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Contact Information</h2>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">
                      Full Name<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none ${
                        errors.name
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-gray-300 dark:border-gray-700 focus:ring-indigo-200 focus:border-indigo-600'
                      } focus:ring-2`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">
                      Email<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none ${
                        errors.email
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-gray-300 dark:border-gray-700 focus:ring-indigo-200 focus:border-indigo-600'
                      } focus:ring-2`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">
                      Phone Number<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 98765 43210"
                      className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none ${
                        errors.phone
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-gray-300 dark:border-gray-700 focus:ring-indigo-200 focus:border-indigo-600'
                      } focus:ring-2`}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (validateStep1()) setStep(2);
                  }}
                  className="w-full md:w-auto mt-6 bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition"
                >
                  Continue to Address
                </button>
              </div>
            )}

            {/* Step 2: Shipping Address */}
            {step === 2 && (
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Shipping Address</h2>

                <div className="space-y-4">
                  {/* Address */}
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">
                      Address<span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="123 Main Street, Apt 4B"
                      className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none ${
                        errors.address
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-gray-300 dark:border-gray-700 focus:ring-indigo-200 focus:border-indigo-600'
                      } focus:ring-2 resize-none`}
                    />
                    {errors.address && (
                      <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                    )}
                  </div>

                  {/* City and State */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">
                        City<span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none ${
                          errors.city
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-gray-300 dark:border-gray-700 focus:ring-indigo-200 focus:border-indigo-600'
                        } focus:ring-2`}
                      />
                      {errors.city && (
                        <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">
                        State<span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none ${
                          errors.state
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-gray-300 dark:border-gray-700 focus:ring-indigo-200 focus:border-indigo-600'
                        } focus:ring-2`}
                      />
                      {errors.state && (
                        <p className="text-red-500 text-sm mt-1">{errors.state}</p>
                      )}
                    </div>
                  </div>

                  {/* Pincode */}
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">
                      Pincode<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      placeholder="123456"
                      className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none ${
                        errors.pincode
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-gray-300 dark:border-gray-700 focus:ring-indigo-200 focus:border-indigo-600'
                      } focus:ring-2`}
                    />
                    {errors.pincode && (
                      <p className="text-red-500 text-sm mt-1">{errors.pincode}</p>
                    )}
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 border-2 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Payment Method */}
            {step === 3 && (
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Payment Method</h2>

                <div className="space-y-4">
                  {/* Cash on Delivery */}
                  <label className="flex items-center p-4 border-2 cursor-pointer rounded-lg transition hover:bg-gray-50 dark:hover:bg-gray-800" style={{borderColor: paymentMethod === 'cod' ? '#4F46E5' : '#E5E7EB'}}>
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="ml-4">
                      <p className="font-bold text-gray-900 dark:text-white">Cash on Delivery (COD)</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Pay when you receive your order</p>
                    </span>
                  </label>

                  {/* UPI */}
                  <label className="flex items-center p-4 border-2 cursor-pointer rounded-lg transition hover:bg-gray-50 dark:hover:bg-gray-800" style={{borderColor: paymentMethod === 'upi' ? '#4F46E5' : '#E5E7EB'}}>
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="ml-4">
                      <p className="font-bold text-gray-900 dark:text-white">UPI / Google Pay</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Fast and secure digital payment</p>
                    </span>
                  </label>

                  {/* Credit/Debit Card */}
                  <label className="flex items-center p-4 border-2 cursor-pointer rounded-lg transition hover:bg-gray-50 dark:hover:bg-gray-800" style={{borderColor: paymentMethod === 'card' ? '#4F46E5' : '#E5E7EB'}}>
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="ml-4">
                      <p className="font-bold text-gray-900 dark:text-white">Credit/Debit Card</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Visa, MasterCard, American Express</p>
                    </span>
                  </label>
                </div>

                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 border-2 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="flex-1 bg-green-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700 transition"
                  >
                    Place Order
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 sticky top-32">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Order Summary
              </h2>

              {/* Items */}
              <div className="mb-6 pb-6 border-b dark:border-gray-800 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between gap-4 mb-3 text-sm">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {item.name} <span className="text-gray-600 dark:text-gray-400">×{item.quantity}</span>
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 text-xs">
                        {item.selectedColor} | Size {item.selectedSize}
                      </p>
                    </div>
                    <p className="font-bold text-gray-900 dark:text-white">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-3 mb-6 pb-6 border-b dark:border-gray-800">
                <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  <span>Delivery</span>
                  <span className={deliveryFee === 0 ? 'text-green-600 font-bold' : ''}>
                    {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  <span>Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-white">
                <span>Total Amount</span>
                <span className="text-indigo-600">{formatPrice(total)}</span>
              </div>

              {/* Trust Badge */}
              <div className="mt-6 pt-6 border-t dark:border-gray-800">
                <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
                  ✓ 100% Secure | ✓ Trusted Payment
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
