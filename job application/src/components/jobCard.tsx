import React from 'react';
import { Job } from '../types';
import { MapPin, Building, Clock, DollarSign } from 'lucide-react';

interface JobCardProps {
  job: Job;
  onClick?: () => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onClick }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <div 
      className={`bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-200 ${
        onClick ? 'cursor-pointer' : ''
      }`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
          <div className="flex items-center text-gray-600 mb-1">
            <Building className="w-4 h-4 mr-2" />
            <span>{job.company}</span>
          </div>
          <div className="flex items-center text-gray-600 mb-1">
            <MapPin className="w-4 h-4 mr-2" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center text-gray-500">
            <Clock className="w-4 h-4 mr-2" />
            <span>{formatDate(job.postedDate)}</span>
          </div>
        </div>
        <div className="text-right">
          {job.salary && (
            <div className="flex items-center text-green-600 font-semibold mb-2">
              <DollarSign className="w-4 h-4 mr-1" />
              <span>{job.salary}</span>
            </div>
          )}
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            job.type === 'remote' 
              ? 'bg-purple-100 text-purple-800'
              : job.type === 'full-time'
              ? 'bg-blue-100 text-blue-800'
              : job.type === 'part-time'
              ? 'bg-orange-100 text-orange-800'
              : 'bg-gray-100 text-gray-800'
          }`}>
            {job.type.charAt(0).toUpperCase() + job.type.slice(1)}
          </span>
        </div>
      </div>
      
      <p className="text-gray-700 mb-4 line-clamp-3">{job.description}</p>
      
      <div className="flex flex-wrap gap-2">
        {job.requiredSkills.slice(0, 6).map((skill, index) => (
          <span 
            key={index}
            className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded-md"
          >
            {skill}
          </span>
        ))}
        {job.requiredSkills.length > 6 && (
          <span className="px-2 py-1 text-gray-500 text-sm">
            +{job.requiredSkills.length - 6} more
          </span>
        )}
      </div>
    </div>
  );
};