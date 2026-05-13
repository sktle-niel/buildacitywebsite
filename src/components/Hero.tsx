import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Build Your Dream City
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Create, manage, and expand your own metropolis in this immersive city-building simulation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-center transition-colors"
            >
              Download for Android
            </a>
            <a 
              href="#"
              className="flex-1 border border-gray-300 hover:border-gray-400 text-gray-700 hover:text-gray-900 py-3 px-6 rounded-lg text-center transition-colors"
            >
              Learn More
            </a>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            iOS version coming soon!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;