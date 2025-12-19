import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Briefcase, Clock, DollarSign, Bookmark } from 'lucide-react';
import { toast } from 'react-toastify';

const mockJobs = [
  {
    id: '1',
    title: 'Senior React Developer',
    company: 'Tech Solutions Inc',
    location: 'Remote',
    type: 'Full-time',
    salary: '$80,000 - $120,000',
    experience: 'Senior',
    skills: ['React', 'TypeScript', 'Node.js'],
    postedAt: '2 days ago',
    description: 'We are looking for an experienced React developer...'
  },
  {
    id: '2',
    title: 'UI/UX Designer',
    company: 'Creative Agency',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$60,000 - $90,000',
    experience: 'Mid',
    skills: ['Figma', 'Adobe XD', 'UI Design'],
    postedAt: '1 week ago',
    description: 'Join our creative team as a UI/UX designer...'
  },
  {
    id: '3',
    title: 'Full Stack Developer',
    company: 'StartUp Hub',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$90,000 - $130,000',
    experience: 'Senior',
    skills: ['React', 'Python', 'AWS'],
    postedAt: '3 days ago',
    description: 'Looking for a talented full stack developer...'
  },
  {
    id: '4',
    title: 'Marketing Manager',
    company: 'Growth Co',
    location: 'Remote',
    type: 'Full-time',
    salary: '$70,000 - $100,000',
    experience: 'Mid',
    skills: ['Digital Marketing', 'SEO', 'Analytics'],
    postedAt: '5 days ago',
    description: 'Seeking an experienced marketing manager...'
  },
  {
    id: '5',
    title: 'Data Analyst',
    company: 'Data Insights',
    location: 'Chicago, IL',
    type: 'Full-time',
    salary: '$65,000 - $95,000',
    experience: 'Entry',
    skills: ['SQL', 'Python', 'Tableau'],
    postedAt: '1 day ago',
    description: 'Join our data team as an analyst...'
  },
  {
    id: '6',
    title: 'Product Manager',
    company: 'Innovation Labs',
    location: 'Boston, MA',
    type: 'Full-time',
    salary: '$100,000 - $140,000',
    experience: 'Senior',
    skills: ['Product Strategy', 'Agile', 'Leadership'],
    postedAt: '4 days ago',
    description: 'Lead product development initiatives...'
  }
];

const Jobs = () => {
  const [jobs, setJobs] = useState(mockJobs);
  const [savedJobs, setSavedJobs] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    type: '',
    experience: ''
  });

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const toggleSaveJob = (jobId) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter(id => id !== jobId));
      toast.info('Job removed from saved');
    } else {
      setSavedJobs([...savedJobs, jobId]);
      toast.success('Job saved successfully');
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         job.company.toLowerCase().includes(filters.search.toLowerCase());
    const matchesLocation = !filters.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesType = !filters.type || job.type === filters.type;
    const matchesExperience = !filters.experience || job.experience === filters.experience;
    
    return matchesSearch && matchesLocation && matchesType && matchesExperience;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Find Your Next Job</h1>
          
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="Job Title or Company"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent min-h-[48px]"
                />
              </div>

              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  name="location"
                  value={filters.location}
                  onChange={handleFilterChange}
                  placeholder="Location"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent min-h-[48px]"
                />
              </div>

              <select
                name="type"
                value={filters.type}
                onChange={handleFilterChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent min-h-[48px]"
              >
                <option value="">Job Type</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>

              <select
                name="experience"
                value={filters.experience}
                onChange={handleFilterChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent min-h-[48px]"
              >
                <option value="">Experience Level</option>
                <option value="Entry">Entry Level</option>
                <option value="Mid">Mid Level</option>
                <option value="Senior">Senior Level</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-gray-600">
            Showing <span className="font-semibold">{filteredJobs.length}</span> jobs
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          {filteredJobs.map(job => (
            <div key={job.id} className="bg-white p-4 sm:p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <Link to={`/jobs/${job.id}`} className="flex-1">
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-900 hover:text-primary-600 transition">
                        {job.title}
                      </h3>
                    </Link>
                    <button
                      onClick={() => toggleSaveJob(job.id)}
                      className="ml-2 p-2 text-gray-400 hover:text-primary-600 transition min-w-[44px] min-h-[44px] flex items-center justify-center"
                    >
                      <Bookmark 
                        size={20} 
                        className={savedJobs.includes(job.id) ? 'text-primary-600 fill-primary-600' : ''} 
                      />
                    </button>
                  </div>
                  
                  <p className="text-gray-700 font-medium mb-3">{job.company}</p>
                  
                  <div className="flex flex-wrap gap-3 sm:gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <MapPin className="mr-2" size={16} />
                      {job.location}
                    </div>
                    <div className="flex items-center">
                      <Briefcase className="mr-2" size={16} />
                      {job.type}
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="mr-2" size={16} />
                      {job.salary}
                    </div>
                    <div className="flex items-center">
                      <Clock className="mr-2" size={16} />
                      {job.postedAt}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary-50 text-primary-600 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4">
                <Link
                  to={`/jobs/${job.id}`}
                  className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition text-center font-semibold min-h-[48px] flex items-center justify-center"
                >
                  View Details
                </Link>
                <Link
                  to={`/jobs/${job.id}/apply`}
                  className="flex-1 bg-white text-primary-600 border-2 border-primary-600 px-6 py-3 rounded-lg hover:bg-primary-50 transition text-center font-semibold min-h-[48px] flex items-center justify-center"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No jobs found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;
