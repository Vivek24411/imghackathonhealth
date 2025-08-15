import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Elyx Health Journey
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Follow Rohan Patel's 8-month health transformation journey with high blood pressure management, 
            featuring personalized care from the Elyx Life team.
          </p>
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
            <div className="grid grid-cols-2 gap-4 text-left">
              <div>
                <h3 className="font-semibold text-gray-800">Starting Point</h3>
                <p className="text-gray-600">BP: 138/92 mmHg</p>
                <p className="text-gray-600">High LDL cholesterol</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Final Results</h3>
                <p className="text-green-600">BP: 122/80 mmHg</p>
                <p className="text-green-600">LDL within optimal range</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Link to="/chat" className="group">
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-600">
                Chat History
              </h3>
              <p className="text-gray-600">
                View WhatsApp-style conversations between Rohan and the Elyx Life team members.
              </p>
            </div>
          </Link>

          <Link to="/timeline" className="group">
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-600">
                Health Timeline
              </h3>
              <p className="text-gray-600">
                Explore major health events and milestones throughout the 8-month journey.
              </p>
            </div>
          </Link>

          <Link to="/metrics" className="group">
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-600">
                Health Metrics
              </h3>
              <p className="text-gray-600">
                Track blood pressure, LDL cholesterol, and HRV trends over time.
              </p>
            </div>
          </Link>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Meet the Elyx Life Team</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl mb-2">👨‍⚕️</div>
                <h4 className="font-semibold">Dr. Warren</h4>
                <p className="text-sm text-gray-600">Medical Strategist</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🥗</div>
                <h4 className="font-semibold">Carla</h4>
                <p className="text-sm text-gray-600">Nutritionist</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">💪</div>
                <h4 className="font-semibold">Rachel</h4>
                <p className="text-sm text-gray-600">Physiotherapist</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">📊</div>
                <h4 className="font-semibold">Advik</h4>
                <p className="text-sm text-gray-600">Performance Scientist</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
