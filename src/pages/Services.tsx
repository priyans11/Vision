import React from 'react';
import { FileText, Globe, Mail, FileSearch, Clock, Shield, Zap, Users } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: FileText,
      title: "Document Upload & Analysis",
      description: "Upload research papers, reports, and documents in multiple formats for comprehensive AI-powered analysis.",
      features: [
        "Support for PDF, DOCX, TXT formats",
        "Intelligent content extraction",
        "Key topic identification",
        "Citation analysis",
        "Abstract summarization"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Globe,
      title: "Web Search & Data Gathering",
      description: "Automated web crawling and data collection to find relevant research, publications, and industry insights.",
      features: [
        "Academic database search",
        "Industry report compilation",
        "Patent and publication tracking",
        "Real-time data updates",
        "Multi-source aggregation"
      ],
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Mail,
      title: "Contact Information Extraction",
      description: "Discover and verify contact details of researchers, authors, and industry professionals in your field.",
      features: [
        "Email address verification",
        "Social media profiles",
        "Institution affiliations",
        "Professional networks",
        "Direct messaging options"
      ],
      color: "from-green-500 to-green-600"
    },
    {
      icon: FileSearch,
      title: "Newsletter-Style Summaries",
      description: "Receive personalized, digestible summaries of the latest research and developments in your areas of interest.",
      features: [
        "Customizable content filters",
        "Weekly/monthly delivery",
        "Visual data presentations",
        "Key insights highlighting",
        "Trending topic alerts"
      ],
      color: "from-orange-500 to-orange-600"
    }
  ];

  const additionalFeatures = [
    {
      icon: Clock,
      title: "Real-time Processing",
      description: "Get instant results with our high-performance processing pipeline"
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Enterprise-grade security ensures your data remains confidential"
    },
    {
      icon: Zap,
      title: "AI-Powered",
      description: "Advanced machine learning algorithms for accurate analysis"
    },
    {
      icon: Users,
      title: "Collaborative",
      description: "Share findings and collaborate with your research team"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {' '}Services
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive tools and services designed to accelerate your research 
            and expand your professional network through intelligent automation.
          </p>
        </div>

        {/* Main Services */}
        <div className="space-y-12 mb-20">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index} 
                className={`bg-white rounded-3xl shadow-xl overflow-hidden ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`flex flex-col lg:flex-row ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Content */}
                  <div className="flex-1 p-8 lg:p-12">
                    <div className="flex items-center mb-6">
                      <div className={`p-4 bg-gradient-to-r ${service.color} rounded-2xl mr-4`}>
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
                        {service.title}
                      </h2>
                    </div>
                    
                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Features:</h3>
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center">
                          <div className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full mr-3`} />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Visual Element */}
                  <div className="flex-1 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-12">
                    <div className={`p-12 bg-gradient-to-r ${service.color} rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300`}>
                      <IconComponent className="h-24 w-24 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Features Grid */}
        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Why Choose Vision?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl inline-flex mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl shadow-xl p-8 lg:p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of researchers who are already using Vision to accelerate 
            their work and expand their professional networks.
          </p>
          <button className="bg-white text-blue-600 hover:text-blue-700 px-8 py-4 rounded-2xl font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Start Your Free Trial
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;
