import React from 'react';
import { FileText, Search, Users, Mail, Target, Lightbulb, Zap, Shield } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: FileText,
      title: "Upload & Analyze Documents",
      description: "Upload PDFs, DOCs, and text files for intelligent analysis and content extraction",
      color: "from-blue-500 to-blue-600",
      size: "col-span-1 row-span-1"
    },
    {
      icon: Search,
      title: "Discover Related Work",
      description: "Find relevant research papers, studies, and publications in your field using AI-powered search",
      color: "from-purple-500 to-purple-600",
      size: "col-span-2 row-span-1"
    },
    {
      icon: Users,
      title: "Find Companies & Researchers",
      description: "Connect with industry experts and academic researchers working on similar topics",
      color: "from-green-500 to-green-600",
      size: "col-span-1 row-span-2"
    },
    {
      icon: Mail,
      title: "Get Contact Details",
      description: "Access verified contact information for seamless professional networking",
      color: "from-orange-500 to-orange-600",
      size: "col-span-1 row-span-1"
    },
    {
      icon: Target,
      title: "Precision Matching",
      description: "Advanced algorithms ensure highly relevant connections and recommendations",
      color: "from-red-500 to-red-600",
      size: "col-span-1 row-span-1"
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Get comprehensive analysis and recommendations within seconds of upload",
      color: "from-yellow-500 to-yellow-600",
      size: "col-span-2 row-span-1"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            About 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {' '}Vision
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're revolutionizing how researchers and professionals discover, analyze, 
            and connect through intelligent document analysis and networking.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mr-4">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                To bridge the gap between researchers, academics, and industry professionals 
                by providing intelligent tools that accelerate discovery, foster collaboration, 
                and drive innovation across all fields of study.
              </p>
            </div>
            <div>
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl mr-4">
                  <Lightbulb className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                A world where knowledge flows freely, where researchers can instantly 
                connect with relevant work and experts, and where collaboration knows 
                no boundaries - powered by cutting-edge AI technology.
              </p>
            </div>
          </div>
        </div>

        {/* Bento Grid Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Platform Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className={`${feature.size} bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 p-6 lg:p-8 group`}
                >
                  <div className={`inline-flex p-3 bg-gradient-to-r ${feature.color} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl shadow-xl p-8 lg:p-12 text-white">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="p-4 bg-white/20 rounded-2xl inline-flex mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Privacy First</h3>
              <p className="text-blue-100">
                Your research and data are protected with enterprise-grade security and privacy measures.
              </p>
            </div>
            <div className="text-center">
              <div className="p-4 bg-white/20 rounded-2xl inline-flex mb-4">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Innovation</h3>
              <p className="text-blue-100">
                Continuously pushing the boundaries of AI and machine learning to serve researchers better.
              </p>
            </div>
            <div className="text-center">
              <div className="p-4 bg-white/20 rounded-2xl inline-flex mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Community</h3>
              <p className="text-blue-100">
                Building a global community of researchers, academics, and professionals united by curiosity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
