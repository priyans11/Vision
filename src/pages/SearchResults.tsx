import React, { useState } from 'react';
import { Building2, User, ExternalLink, Mail, Phone, MapPin, Calendar } from 'lucide-react';

interface SearchResult {
  id: string;
  type: 'company' | 'researcher';
  title: string;
  description: string;
  relevanceScore: number;
  contact?: {
    email?: string;
    phone?: string;
    location?: string;
  };
  details: {
    founded?: string;
    employees?: string;
    website?: string;
    affiliation?: string;
    publications?: number;
    citations?: number;
  };
}

const SearchResults: React.FC = () => {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  // Dummy data for demonstration
  const searchResults: SearchResult[] = [
    {
      id: '1',
      type: 'company',
      title: 'DeepMind Technologies',
      description: 'Leading AI research company focused on artificial general intelligence, machine learning, and neural networks. Known for breakthrough research in reinforcement learning and protein folding.',
      relevanceScore: 95,
      contact: {
        email: 'research@deepmind.com',
        phone: '+44 20 7014 2000',
        location: 'London, UK'
      },
      details: {
        founded: '2010',
        employees: '1000+',
        website: 'deepmind.com'
      }
    },
    {
      id: '2',
      type: 'researcher',
      title: 'Dr. Sarah Chen - Stanford University',
      description: 'Professor of Computer Science specializing in natural language processing, machine learning, and computational linguistics. Leading researcher in transformer architectures.',
      relevanceScore: 88,
      contact: {
        email: 's.chen@stanford.edu',
        location: 'Stanford, CA'
      },
      details: {
        affiliation: 'Stanford AI Lab',
        publications: 127,
        citations: 15420
      }
    },
    {
      id: '3',
      type: 'company',
      title: 'Anthropic',
      description: 'AI safety-focused research company developing safe, beneficial AI systems. Specializes in Constitutional AI and large language model alignment.',
      relevanceScore: 82,
      contact: {
        email: 'research@anthropic.com',
        location: 'San Francisco, CA'
      },
      details: {
        founded: '2021',
        employees: '500+',
        website: 'anthropic.com'
      }
    },
    {
      id: '4',
      type: 'researcher',
      title: 'Prof. Michael Rodriguez - MIT',
      description: 'Distinguished researcher in robotics and autonomous systems. Pioneer in multi-agent coordination and swarm intelligence with applications in distributed computing.',
      relevanceScore: 75,
      contact: {
        email: 'm.rodriguez@mit.edu',
        phone: '+1 617 253 1000',
        location: 'Cambridge, MA'
      },
      details: {
        affiliation: 'MIT CSAIL',
        publications: 89,
        citations: 8930
      }
    }
  ];

  const toggleCard = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const getRelevanceColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Search Results
          </h1>
          <p className="text-gray-600 text-lg">
            Found {searchResults.length} relevant matches for your document analysis
          </p>
        </div>

        {/* Results Grid */}
        <div className="space-y-6">
          {searchResults.map((result) => {
            const isExpanded = expandedCard === result.id;
            const IconComponent = result.type === 'company' ? Building2 : User;

            return (
              <div
                key={result.id}
                className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Main Card Content */}
                <div className="p-6 lg:p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1">
                      {/* Header */}
                      <div className="flex items-start space-x-4 mb-4">
                        <div className={`p-3 rounded-2xl ${
                          result.type === 'company' 
                            ? 'bg-gradient-to-br from-blue-500 to-blue-600' 
                            : 'bg-gradient-to-br from-purple-500 to-purple-600'
                        }`}>
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-900">
                              {result.title}
                            </h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRelevanceColor(result.relevanceScore)}`}>
                              {result.relevanceScore}% match
                            </span>
                          </div>
                          <span className="text-sm text-gray-500 capitalize">
                            {result.type}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {result.description}
                      </p>

                      {/* Quick Stats */}
                      <div className="flex flex-wrap gap-4 mb-6">
                        {result.type === 'company' ? (
                          <>
                            {result.details.founded && (
                              <div className="flex items-center text-sm text-gray-500">
                                <Calendar className="h-4 w-4 mr-1" />
                                Founded {result.details.founded}
                              </div>
                            )}
                            {result.details.employees && (
                              <div className="flex items-center text-sm text-gray-500">
                                <User className="h-4 w-4 mr-1" />
                                {result.details.employees} employees
                              </div>
                            )}
                          </>
                        ) : (
                          <>
                            {result.details.publications && (
                              <div className="flex items-center text-sm text-gray-500">
                                <span className="font-medium">{result.details.publications}</span>
                                <span className="ml-1">publications</span>
                              </div>
                            )}
                            {result.details.citations && (
                              <div className="flex items-center text-sm text-gray-500">
                                <span className="font-medium">{result.details.citations}</span>
                                <span className="ml-1">citations</span>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="flex flex-col space-y-3">
                      <button
                        onClick={() => toggleCard(result.id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200 shadow-sm"
                      >
                        {isExpanded ? 'Show Less' : 'View Details'}
                      </button>
                      {result.details.website && (
                        <a
                          href={`https://${result.details.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center space-x-2 text-gray-600 hover:text-gray-900 px-6 py-3 border border-gray-300 rounded-xl transition-colors duration-200"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>Visit Website</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="border-t border-gray-200 bg-gray-50 p-6 lg:p-8">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">
                      Contact Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {result.contact?.email && (
                        <div className="flex items-center space-x-3 p-3 bg-white rounded-xl">
                          <Mail className="h-5 w-5 text-gray-500" />
                          <div>
                            <p className="text-sm text-gray-500">Email</p>
                            <p className="font-medium text-gray-900">
                              {result.contact.email}
                            </p>
                          </div>
                        </div>
                      )}
                      {result.contact?.phone && (
                        <div className="flex items-center space-x-3 p-3 bg-white rounded-xl">
                          <Phone className="h-5 w-5 text-gray-500" />
                          <div>
                            <p className="text-sm text-gray-500">Phone</p>
                            <p className="font-medium text-gray-900">
                              {result.contact.phone}
                            </p>
                          </div>
                        </div>
                      )}
                      {result.contact?.location && (
                        <div className="flex items-center space-x-3 p-3 bg-white rounded-xl">
                          <MapPin className="h-5 w-5 text-gray-500" />
                          <div>
                            <p className="text-sm text-gray-500">Location</p>
                            <p className="font-medium text-gray-900">
                              {result.contact.location}
                            </p>
                          </div>
                        </div>
                      )}
                      {result.details.affiliation && (
                        <div className="flex items-center space-x-3 p-3 bg-white rounded-xl">
                          <Building2 className="h-5 w-5 text-gray-500" />
                          <div>
                            <p className="text-sm text-gray-500">Affiliation</p>
                            <p className="font-medium text-gray-900">
                              {result.details.affiliation}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
