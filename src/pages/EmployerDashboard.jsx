import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Briefcase, Users, CheckCircle, TrendingUp } from 'lucide-react';

const EmployerDashboard = () => {
  const { isDarkMode } = useTheme();
  
  const stats = [
    { label: 'Active Jobs', value: '8', icon: Briefcase, color: 'bg-blue-500' },
    { label: 'Total Applications', value: '156', icon: Users, color: 'bg-green-500' },
    { label: 'Shortlisted', value: '24', icon: CheckCircle, color: 'bg-purple-500' },
    { label: 'Views This Month', value: '1.2K', icon: TrendingUp, color: 'bg-orange-500' }
  ];

  const activeJobs = [
    { id: 1, title: 'Senior React Developer', applications: 45, views: 320, posted: '2 days ago' },
    { id: 2, title: 'UI/UX Designer', applications: 38, views: 280, posted: '5 days ago' },
    { id: 3, title: 'Product Manager', applications: 52, views: 410, posted: '1 week ago' }
  ];

  const recentApplications = [
    { id: 1, candidate: 'John Doe', job: 'Senior React Developer', status: 'New', time: '2 hours ago' },
    { id: 2, candidate: 'Jane Smith', job: 'UI/UX Designer', status: 'Reviewed', time: '5 hours ago' },
    { id: 3, candidate: 'Mike Johnson', job: 'Product Manager', status: 'Shortlisted', time: '1 day ago' }
  ];

  return (
    <div className={`min-h-screen py-6 sm:py-8 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div>
            <h1 className={`text-2xl sm:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Employer Dashboard</h1>
            <p className={`mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Manage your job postings and applications</p>
          </div>
          <Link
            to="/employer/post-job"
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition font-semibold min-h-[48px] flex items-center justify-center"
          >
            Post New Job
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {stats.map((stat, index) => (
            <div key={index} className={`p-6 rounded-lg shadow-md ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="text-white" size={24} />
                </div>
              </div>
              <p className={`text-2xl sm:text-3xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <div className={`rounded-lg shadow-md p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Active Job Postings</h2>
              <Link to="/employer/jobs" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {activeJobs.map(job => (
                <div key={job.id} className={`border-b pb-4 last:border-0 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{job.title}</h3>
                  <div className={`flex flex-wrap gap-4 mt-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    <span>{job.applications} applications</span>
                    <span>{job.views} views</span>
                    <span className="text-gray-500">Posted {job.posted}</span>
                  </div>
                  <Link
                    to={`/employer/jobs/${job.id}`}
                    className="inline-block mt-2 text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    Manage →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className={`rounded-lg shadow-md p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Recent Applications</h2>
              <Link to="/employer/applications" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {recentApplications.map(app => (
                <div key={app.id} className={`border-b pb-4 last:border-0 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{app.candidate}</h3>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{app.job}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      app.status === 'Shortlisted' ? 'bg-green-100 text-green-700' :
                      app.status === 'Reviewed' ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {app.status}
                    </span>
                    <span className="text-xs text-gray-500">{app.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 bg-primary-50 border border-primary-200 rounded-lg p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Need More Visibility?</h3>
              <p className="text-gray-600">Upgrade your plan to reach more candidates</p>
            </div>
            <button className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition font-semibold min-h-[48px] flex items-center whitespace-nowrap">
              View Plans
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
