import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Briefcase, DollarSign, Clock, ArrowLeft } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const mockJobs = {
  '1': {
    id: '1',
    title: 'Senior React Developer',
    company: 'Tech Solutions Inc',
    location: 'Remote',
    type: 'Full-time',
    salary: '$80,000 - $120,000',
    experience: 'Senior',
    skills: ['React', 'TypeScript', 'Node.js', 'Redux', 'REST APIs'],
    postedAt: '2 days ago',
    description: `
      <h3>About the Role</h3>
      <p>We are looking for an experienced React developer to join our growing team. You will be responsible for developing and maintaining high-quality web applications.</p>
      
      <h3>Responsibilities</h3>
      <ul>
        <li>Develop new user-facing features using React.js</li>
        <li>Build reusable components and front-end libraries</li>
        <li>Translate designs and wireframes into high-quality code</li>
        <li>Optimize components for maximum performance</li>
        <li>Collaborate with backend developers and designers</li>
      </ul>
      
      <h3>Requirements</h3>
      <ul>
        <li>5+ years of experience with React.js</li>
        <li>Strong proficiency in JavaScript, including ES6+</li>
        <li>Experience with TypeScript</li>
        <li>Familiarity with RESTful APIs</li>
        <li>Knowledge of modern authorization mechanisms</li>
        <li>Experience with Git version control</li>
      </ul>
      
      <h3>Benefits</h3>
      <ul>
        <li>Competitive salary</li>
        <li>Health insurance</li>
        <li>Remote work flexibility</li>
        <li>Professional development opportunities</li>
        <li>401(k) matching</li>
      </ul>
    `,
    companyDescription: 'Tech Solutions Inc is a leading technology company specializing in innovative software solutions.',
    applicationsCount: 45
  }
};

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const job = mockJobs[id] || mockJobs['1'];

  const handleApply = () => {
    if (!currentUser) {
      toast.info('Please login to apply for jobs');
      navigate('/login');
      return;
    }
    
    if (currentUser.role !== 'job_seeker') {
      toast.error('Only job seekers can apply for jobs');
      return;
    }

    navigate(`/jobs/${id}/apply`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-primary-600 hover:text-primary-700 mb-6 min-h-[44px]"
        >
          <ArrowLeft className="mr-2" size={18} />
          Back to Jobs
        </button>

        <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">{job.title}</h1>
          <p className="text-xl text-gray-700 font-medium mb-6">{job.company}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center text-gray-600">
              <MapPin className="mr-3 text-primary-600" size={20} />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Briefcase className="mr-3 text-primary-600" size={20} />
              <span>{job.type}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <DollarSign className="mr-3 text-primary-600" size={20} />
              <span>{job.salary}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Clock className="mr-3 text-primary-600" size={20} />
              <span>Posted {job.postedAt}</span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-primary-50 text-primary-600 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              {job.applicationsCount} applications
            </span>
          </div>

          <button
            onClick={handleApply}
            className="w-full sm:w-auto bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition font-semibold min-h-[48px]"
          >
            Apply for this Job
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 mb-6">
          <h2 className="text-xl sm:text-2xl font-bold mb-4">Job Description</h2>
          <div 
            className="prose prose-sm sm:prose max-w-none text-gray-700"
            dangerouslySetInnerHTML={{ __html: job.description }}
          />
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold mb-4">About {job.company}</h2>
          <p className="text-gray-700">{job.companyDescription}</p>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
