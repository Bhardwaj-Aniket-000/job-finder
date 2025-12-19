import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  LayoutDashboard, 
  FileText, 
  Bookmark, 
  MessageSquare, 
  Settings, 
  LogOut,
  TrendingUp,
  Clock,
  CheckCircle,
  MapPin,
  DollarSign,
  Briefcase,
  X
} from 'lucide-react';

const JobSeekerDashboard = () => {
  const { currentUser, logout } = useAuth();
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const stats = [
    { label: 'Applications Sent', value: '12', subtext: 'of them', icon: FileText, color: isDarkMode ? 'bg-blue-600' : 'bg-blue-500' },
    { label: 'Favorite Jobs', value: '3', subtext: 'of them', icon: Bookmark, color: isDarkMode ? 'bg-green-600' : 'bg-green-500' },
    { label: 'Job Alerts', value: '1', subtext: 'Pending', icon: TrendingUp, color: isDarkMode ? 'bg-purple-600' : 'bg-purple-500' }
  ];

  const recommendedJobs = [
    {
      id: 1,
      title: 'Senior Product Designer',
      company: 'Google',
      location: 'Dhaka, Bangladesh',
      salary: '$20k - $25k',
      type: 'Full-Time',
      level: 'Senior',
      tags: ['Agile', 'Figma']
    },
    {
      id: 2,
      title: 'UX Researcher',
      company: 'Airbnb',
      location: 'New York, USA',
      salary: '$14k - $25k',
      type: 'Contract',
      level: 'Mid-Senior',
      tags: ['Contract', 'No-Degree']
    },
    {
      id: 3,
      title: 'Product Designer Systems',
      company: 'Twitter',
      location: 'New York, USA',
      salary: '$30k - $55k',
      type: 'Full-Time',
      level: 'Expert',
      tags: ['Full-Time', 'Urgent']
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'application',
      title: 'Profile View',
      description: 'A new company viewed your profile',
      time: '2 hours ago'
    },
    {
      id: 2,
      type: 'message',
      title: 'New Message',
      description: 'You have a new message from Google',
      time: '5 hours ago'
    },
    {
      id: 3,
      type: 'update',
      title: 'Application Update',
      description: 'Your application status was updated',
      time: '1 day ago'
    }
  ];

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { id: 'applications', label: 'My Applications', icon: FileText, path: '/my-applications' },
    { id: 'saved', label: 'Saved Jobs', icon: Bookmark, path: '/saved-jobs' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, path: '/messages', badge: 1 },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/profile' }
  ];

  return (
    <div className={`flex min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      } ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-r`}>
        <div className="flex flex-col h-full">
          {/* Profile Section */}
          <div className={`p-6 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-lg">
                {currentUser?.displayName?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div className="flex-1">
                <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {currentUser?.displayName || 'Alex Morgan'}
                </h3>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Job Seeker</p>
              </div>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden text-gray-500 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {menuItems.map(item => (
              <Link
                key={item.id}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition min-h-[48px] ${
                  activeTab === item.id
                    ? isDarkMode
                      ? 'bg-primary-600 text-white'
                      : 'bg-primary-50 text-primary-600'
                    : isDarkMode
                      ? 'text-gray-300 hover:bg-gray-700'
                      : 'text-gray-700 hover:bg-gray-100'
                }`}
                onClick={() => setActiveTab(item.id)}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
                {item.badge && (
                  <span className="ml-auto bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* Logout Button */}
          <div className={`p-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <button
              onClick={() => setShowLogoutModal(true)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition w-full min-h-[48px] ${
                isDarkMode
                  ? 'text-gray-300 hover:bg-gray-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h1 className={`text-2xl sm:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Welcome back, {currentUser?.displayName?.split(' ')[0] || 'Alex'}
              </h1>
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg bg-primary-600 text-white"
              >
                <LayoutDashboard size={24} />
              </button>
            </div>
            <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Here is your daily activities and job alerts</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`rounded-lg p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className={`text-3xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {stat.value}
                    </p>
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {stat.subtext}
                    </p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <stat.icon className="text-white" size={24} />
                  </div>
                </div>
                <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Profile Strength Card */}
          <div className={`rounded-lg p-6 mb-6 ${isDarkMode ? 'bg-gradient-to-r from-blue-900 to-blue-800' : 'bg-gradient-to-r from-blue-500 to-blue-600'} text-white shadow-lg`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">Profile Strength: 85%</h3>
                <p className="text-blue-100 mb-4">Your profile is looking great! Complete it to get better job matches.</p>
                <div className="w-full bg-blue-400 rounded-full h-2 mb-2">
                  <div className="bg-white h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              <Link
                to="/profile"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition min-h-[48px] flex items-center whitespace-nowrap"
              >
                Improve Profile
              </Link>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recommended Jobs */}
            <div className="lg:col-span-2">
              <div className={`rounded-lg shadow-md p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <div className="flex justify-between items-center mb-6">
                  <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Recommended for you
                  </h2>
                  <Link
                    to="/jobs"
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    View All
                  </Link>
                </div>
                <div className="space-y-4">
                  {recommendedJobs.map(job => (
                    <div
                      key={job.id}
                      className={`p-4 rounded-lg border transition hover:shadow-md ${
                        isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className={`font-bold text-lg mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            {job.title}
                          </h3>
                          <p className={`text-sm mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {job.company}
                          </p>
                          <div className="flex flex-wrap gap-2 text-sm mb-3">
                            <span className={`flex items-center gap-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              <MapPin size={14} />
                              {job.location}
                            </span>
                            <span className={`flex items-center gap-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              <DollarSign size={14} />
                              {job.salary}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              isDarkMode ? 'bg-gray-600 text-gray-200' : 'bg-gray-200 text-gray-700'
                            }`}>
                              {job.type}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              isDarkMode ? 'bg-gray-600 text-gray-200' : 'bg-gray-200 text-gray-700'
                            }`}>
                              {job.level}
                            </span>
                          </div>
                        </div>
                        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition font-medium text-sm min-h-[44px] whitespace-nowrap">
                          Easy Apply
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="lg:col-span-1">
              <div className={`rounded-lg shadow-md p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <h2 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Recent Activity
                </h2>
                <div className="space-y-4">
                  {recentActivity.map(activity => (
                    <div key={activity.id} className={`pb-4 border-b last:border-0 ${
                      isDarkMode ? 'border-gray-700' : 'border-gray-200'
                    }`}>
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${
                          activity.type === 'application' ? 'bg-blue-100 text-blue-600' :
                          activity.type === 'message' ? 'bg-green-100 text-green-600' :
                          'bg-purple-100 text-purple-600'
                        }`}>
                          {activity.type === 'application' && <TrendingUp size={16} />}
                          {activity.type === 'message' && <MessageSquare size={16} />}
                          {activity.type === 'update' && <CheckCircle size={16} />}
                        </div>
                        <div className="flex-1">
                          <h4 className={`font-semibold text-sm mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            {activity.title}
                          </h4>
                          <p className={`text-xs mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {activity.description}
                          </p>
                          <p className={`text-xs flex items-center gap-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                            <Clock size={12} />
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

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

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default JobSeekerDashboard;
