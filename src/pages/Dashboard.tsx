import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../components/FileUpload';
import { CheckCircle, ArrowRight, FileText, Search, Users } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const navigate = useNavigate();

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    setIsAnalyzing(true);
    
    // Simulate analysis process
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 3000);
  };

  const viewResults = () => {
    navigate('/results');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Research
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {' '}Dashboard
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Upload your research document to discover related work, find relevant researchers, 
            and expand your professional network.
          </p>
        </div>

        {!uploadedFile && (
          <>
            {/* Upload Section */}
            <div className="mb-16">
              <FileUpload onUpload={handleFileUpload} />
            </div>

            {/* How it Works */}
            <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                How It Works
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl inline-flex mb-4">
                    <FileText className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    1. Upload Document
                  </h3>
                  <p className="text-gray-600">
                    Upload your research paper, report, or any document in PDF, DOC, or TXT format.
                  </p>
                </div>
                <div className="text-center">
                  <div className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl inline-flex mb-4">
                    <Search className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    2. AI Analysis
                  </h3>
                  <p className="text-gray-600">
                    Our AI analyzes your document to identify key topics, themes, and research areas.
                  </p>
                </div>
                <div className="text-center">
                  <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl inline-flex mb-4">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    3. Discover & Connect
                  </h3>
                  <p className="text-gray-600">
                    Get matched with relevant researchers, companies, and research papers in your field.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Analysis Status */}
        {uploadedFile && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
              {isAnalyzing && (
                <>
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-6"></div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Analyzing Your Document
                  </h2>
                  <p className="text-gray-600 mb-6">
                    We're processing "{uploadedFile.name}" and searching for relevant connections...
                  </p>
                  <div className="bg-gray-200 rounded-full h-2 mb-4">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
                  </div>
                  <p className="text-sm text-gray-500">This usually takes 30-60 seconds</p>
                </>
              )}

              {analysisComplete && (
                <>
                  <div className="p-4 bg-green-100 rounded-full inline-flex mb-6">
                    <CheckCircle className="h-16 w-16 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Analysis Complete!
                  </h2>
                  <p className="text-gray-600 mb-8">
                    We found 12 relevant researchers, 8 companies, and 24 related papers 
                    for "{uploadedFile.name}".
                  </p>
                  
                  {/* Results Summary */}
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="p-4 bg-blue-50 rounded-2xl">
                      <div className="text-2xl font-bold text-blue-600 mb-1">12</div>
                      <div className="text-sm text-gray-600">Researchers</div>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-2xl">
                      <div className="text-2xl font-bold text-purple-600 mb-1">8</div>
                      <div className="text-sm text-gray-600">Companies</div>
                    </div>
                    <div className="p-4 bg-green-50 rounded-2xl">
                      <div className="text-2xl font-bold text-green-600 mb-1">24</div>
                      <div className="text-sm text-gray-600">Papers</div>
                    </div>
                  </div>

                  <button
                    onClick={viewResults}
                    className="group flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 mx-auto"
                  >
                    <span className="text-lg font-semibold">View Results</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
