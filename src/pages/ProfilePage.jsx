import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { scrollToTop } from '../utils/helpers';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout} = useApp();

  useEffect(() => {
    scrollToTop();
    document.title = 'My Profile - StepStyle';

    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">My Profile</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 space-y-3">
              <div
                className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-2xl text-white font-bold mb-4 mx-auto"
              >
                {user.name.charAt(0).toUpperCase()}
              </div>
              <p className="text-center font-bold text-gray-900 dark:text-white">{user.name}</p>
              <p className="text-center text-gray-600 dark:text-gray-300 text-sm">{user.email}</p>

              <button
                onClick={handleLogout}
                className="w-full mt-6 bg-red-600 text-white py-2 rounded-lg font-bold hover:bg-red-700 transition"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3 space-y-6">
            {/* Profile Info */}
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Account Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-gray-600 dark:text-gray-400 text-sm">Name</label>
                  <p className="font-bold text-gray-900 dark:text-white">{user.name}</p>
                </div>
                <div>
                  <label className="text-gray-600 dark:text-gray-400 text-sm">Email</label>
                  <p className="font-bold text-gray-900 dark:text-white">{user.email}</p>
                </div>
                <div>
                  <label className="text-gray-600 dark:text-gray-400 text-sm">Phone</label>
                  <p className="font-bold text-gray-900 dark:text-white">{user.phone || 'Not added'}</p>
                </div>
                <div>
                  <label className="text-gray-600 dark:text-gray-400 text-sm">Member Since</label>
                  <p className="font-bold text-gray-900 dark:text-white">
                    {new Date(user.createdAt).toLocaleDateString('en-IN')}
                  </p>
                </div>
              </div>
              <button className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700 transition">
                Edit Profile
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 text-center">
                <p className="text-3xl font-bold text-indigo-600 mb-2">0</p>
                <p className="text-gray-600 dark:text-gray-300">Total Orders</p>
              </div>
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 text-center">
                <p className="text-3xl font-bold text-green-600 mb-2">₹0</p>
                <p className="text-gray-600 dark:text-gray-300">Total Spent</p>
              </div>
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 text-center">
                <p className="text-3xl font-bold text-purple-600 mb-2">Member</p>
                <p className="text-gray-600 dark:text-gray-300">Account Status</p>
              </div>
            </div>

            {/* Orders Section */}
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">My Orders</h2>
              <div className="text-center py-12">
                <p className="text-gray-600 dark:text-gray-300 text-lg">No orders yet</p>
                <Link
                  to="/products"
                  className="inline-block mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700 transition"
                  onClick={scrollToTop}
                >
                  Start Shopping
                </Link>
              </div>
            </div>

            {/* Saved Addresses */}
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Saved Addresses</h2>
              <div className="text-center py-12">
                <p className="text-gray-600 dark:text-gray-300 text-lg">No saved addresses</p>
                <button className="inline-block mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700 transition">
                  Add Address
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
