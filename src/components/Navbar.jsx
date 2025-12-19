import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Briefcase, User, Menu, X, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
    setShowLogoutModal(false);
  };

  const openLogoutModal = () => {
    setShowLogoutModal(true);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`shadow-md sticky top-0 z-50 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Briefcase className="text-primary-600" size={28} />
              <span className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>JobFinder</span>
            </Link>

            <div className="hidden md:flex items-center space-x-6">
              <Link to="/jobs" className={`transition ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}>
                Find Jobs
              </Link>
              {currentUser ? (
                <>
                  {currentUser.role === 'job_seeker' ? (
                    <>
                      <Link to="/dashboard" className={`transition ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}>
                        Dashboard
                      </Link>
                      <Link to="/profile" className={`transition ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}>
                        Profile
                      </Link>
                      <Link to="/my-applications" className={`transition ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}>
                        My Applications
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to="/employer/dashboard" className={`transition ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}>
                        Dashboard
                      </Link>
                      <Link to="/employer/post-job" className={`transition ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}>
                        Post Job
                      </Link>
                      <Link to="/employer/applications" className={`transition ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}>
                        Applications
                      </Link>
                    </>
                  )}
                  <button
                    onClick={toggleTheme}
                    className={`p-2 rounded-lg transition min-w-[44px] min-h-[44px] flex items-center justify-center ${isDarkMode ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                  </button>
                  <button
                    onClick={openLogoutModal}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition min-h-[44px]"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={toggleTheme}
                    className={`p-2 rounded-lg transition min-w-[44px] min-h-[44px] flex items-center justify-center ${isDarkMode ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                  </button>
                  <Link
                    to="/login"
                    className={`transition ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition min-h-[44px] flex items-center"
                  >
                    Sign Up
                  </Link>
                </>
              )}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

        {mobileMenuOpen && (
          <div className={`md:hidden border-t ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <div className="px-4 py-3 space-y-3">
              <Link
                to="/jobs"
                className={`block py-2 min-h-[44px] flex items-center ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Find Jobs
              </Link>
              {currentUser ? (
                <>
                  {currentUser.role === 'job_seeker' ? (
                    <>
                      <Link
                        to="/dashboard"
                        className={`block py-2 min-h-[44px] flex items-center ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Dashboard
                      </Link>
                      <Link
                        to="/profile"
                        className={`block py-2 min-h-[44px] flex items-center ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Profile
                      </Link>
                      <Link
                        to="/my-applications"
                        className={`block py-2 min-h-[44px] flex items-center ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        My Applications
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/employer/dashboard"
                        className={`block py-2 min-h-[44px] flex items-center ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Dashboard
                      </Link>
                      <Link
                        to="/employer/post-job"
                        className={`block py-2 min-h-[44px] flex items-center ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Post Job
                      </Link>
                      <Link
                        to="/employer/applications"
                        className={`block py-2 min-h-[44px] flex items-center ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Applications
                      </Link>
                    </>
                  )}
                  <button
                    onClick={() => {
                      toggleTheme();
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition min-h-[44px] ${isDarkMode ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                  </button>
                  <button
                    onClick={openLogoutModal}
                    className="w-full bg-red-500 text-white px-4 py-3 rounded-lg hover:bg-red-600 transition min-h-[44px]"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      toggleTheme();
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition min-h-[44px] ${isDarkMode ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                  </button>
                  <Link
                    to="/login"
                    className={`block py-2 min-h-[44px] flex items-center ${isDarkMode ? 'text-gray-300 hover:text-primary-400' : 'text-gray-700 hover:text-primary-600'}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition text-center min-h-[44px] flex items-center justify-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`rounded-lg p-6 max-w-md w-full ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Confirm Logout
            </h3>
            <p className={`mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Are you sure you want to logout? You will need to sign in again to access your account.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className={`flex-1 px-4 py-3 rounded-lg font-semibold transition min-h-[48px] ${
                  isDarkMode
                    ? 'bg-gray-700 text-white hover:bg-gray-600'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 bg-red-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-red-700 transition min-h-[48px]"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
