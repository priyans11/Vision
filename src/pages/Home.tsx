import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Search, Users, Mail } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left lg:pr-8">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Discover Research,
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {' '}Connect{' '}
              </span>
              with Experts
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-600 mb-8 max-w-2xl">
              Upload your research documents and instantly discover related work, 
              find relevant companies, and connect with researchers in your field. 
              Powered by AI-driven analysis.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              <div className="flex flex-col items-center p-4 bg-white rounded-2xl shadow-sm">
                <FileText className="h-8 w-8 text-blue-600 mb-2" />
                <span className="text-sm font-medium text-gray-700">Document Analysis</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white rounded-2xl shadow-sm">
                <Search className="h-8 w-8 text-purple-600 mb-2" />
                <span className="text-sm font-medium text-gray-700">Research Discovery</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white rounded-2xl shadow-sm">
                <Users className="h-8 w-8 text-green-600 mb-2" />
                <span className="text-sm font-medium text-gray-700">Expert Network</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white rounded-2xl shadow-sm">
                <Mail className="h-8 w-8 text-orange-600 mb-2" />
                <span className="text-sm font-medium text-gray-700">Direct Contact</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center lg:justify-start">
              <Link to="/dashboard" className="group flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                <span className="text-lg font-semibold">Get Started</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>

          {/* Animation */}
          <div className="flex-1 mt-12 lg:mt-0 max-w-md lg:max-w-lg">
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              {/* Placeholder for Lottie animation */}
              <div className="w-full h-80 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
                <Search className="h-24 w-24 text-blue-500 animate-pulse" />
              </div>
              {/* 
              Uncomment this when you add the actual Lottie animation files:
              <Lottie 
                animationData={animationData} 
                loop={true}
                className="w-full h-80"
              />
              */}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">-- K+</div>
              <div className="text-gray-600">Documents Analyzed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">-- K+</div>
              <div className="text-gray-600">Researchers Connected</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">-- %</div>
              <div className="text-gray-600">Match Accuracy</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
