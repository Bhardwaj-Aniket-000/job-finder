import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Briefcase, MapPin, DollarSign, Calendar, Search } from 'lucide-react';

const MyApplications = () => {
  const { isDarkMode } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const applications = [
    {
      id: 1,
      jobTitle: 'Senior React Developer',
      company: 'Tech Solutions Inc.',
      location: 'Remote',
      salary: '$80k - $120k',
      appliedDate: '2024-12-15',
      status: 'Under Review',
      statusColor: 'blue'
    },
    {
      id: 2,
      jobTitle: 'Full Stack Developer',
      company: 'StartUp Hub',
      location: 'New York, NY',
      salary: '$70k - $100k',
      appliedDate: '2024-12-12',
      status: 'Pending',
      statusColor: 'yellow'
    },
    {
      id: 3,
      jobTitle: 'UI/UX Designer',
      company: 'Creative Agency',
      location: 'San Francisco, CA',
      salary: '$65k - $90k',
      appliedDate: '2024-12-10',
      status: 'Shortlisted',
      statusColor: 'green'
    },
    {
      id: 4,
      jobTitle: 'Frontend Developer',
      company: 'Digital Solutions',
      location: 'Remote',
      salary: '$75k - $95k',
      appliedDate: '2024-12-08',
      status: 'Rejected',
      statusColor: 'red'
    },
    {
      id: 5,
      jobTitle: 'Product Designer',
      company: 'Design Studio',
      location: 'Los Angeles, CA',
      salary: '$70k - $100k',
      appliedDate: '2024-12-05',
      status: 'Interview Scheduled',
      statusColor: 'purple'
    }
  ];

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || app.status.toLowerCase().includes(filterStatus.toLowerCase());
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (color) => {
    const colors = {
      blue: isDarkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-700',
      yellow: isDarkMode ? 'bg-yellow-900 text-yellow-300' : 'bg-yellow-100 text-yellow-700',
      green: isDarkMode ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-700',
      red: isDarkMode ? 'bg-red-900 text-red-300' : 'bg-red-100 text-red-700',
      purple: isDarkMode ? 'bg-purple-900 text-purple-300' : 'bg-purple-100 text-purple-700'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className={`min-h-screen py-8 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className={`text-2xl sm:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            My Applications
          </h1>
          <p className={`mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Track and manage your job applications
          </p>
        </div>

        <div className={`rounded-lg shadow-lg p-6 mb-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} size={20} />
              <input
                type="text"
                placeholder="Search applications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent min-h-[48px] ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className={`px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent min-h-[48px] ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="review">Under Review</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="interview">Interview</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {filteredApplications.map(app => (
            <div
              key={app.id}
              className={`rounded-lg shadow-md p-6 hover:shadow-lg transition ${
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex-1">
                  <h3 className={`text-xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {app.jobTitle}
                  </h3>
                  <p className={`text-lg mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {app.company}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className={`flex items-center gap-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <MapPin size={16} />
                      <span>{app.location}</span>
                    </div>
                    <div className={`flex items-center gap-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <DollarSign size={16} />
                      <span>{app.salary}</span>
                    </div>
                    <div className={`flex items-center gap-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <Calendar size={16} />
                      <span>Applied: {new Date(app.appliedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${getStatusColor(app.statusColor)}`}>
                    {app.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredApplications.length === 0 && (
          <div className={`text-center py-12 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <Briefcase className={`mx-auto mb-4 ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`} size={48} />
            <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              No applications found
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplications;
