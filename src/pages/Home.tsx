import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot as Lotus, Leaf, Brain, Heart, Users, Star } from 'lucide-react';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: <Lotus className="h-8 w-8" />,
      title: "Ancient Ayurveda",
      description: "Discover the timeless wisdom of Ayurvedic healing and balance your doshas naturally.",
      link: "/ayurveda-yoga",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Leaf className="h-8 w-8" />,
      title: "Nutrition & Diet",
      description: "Explore Indian superfoods and traditional dietary practices for optimal health.",
      link: "/nutrition",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Mental Wellness",
      description: "Embrace meditation, mindfulness, and traditional practices for mental harmony.",
      link: "/mental-health",
      color: "from-blue-500 to-purple-500"
    }
  ];

  const stats = [
    { number: "5000+", label: "Years of Wisdom", icon: <Star className="h-6 w-6" /> },
    { number: "50+", label: "Wellness Articles", icon: <Leaf className="h-6 w-6" /> },
    { number: "1000+", label: "Happy Readers", icon: <Users className="h-6 w-6" /> },
    { number: "100+", label: "Health Tips", icon: <Heart className="h-6 w-6" /> }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-100 via-yellow-50 to-green-100 py-20 lg:py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border-2 border-orange-500 rounded-full animate-pulse"></div>
          <div className="absolute top-32 right-20 w-24 h-24 border-2 border-green-500 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-20 h-20 border-2 border-yellow-500 rounded-full animate-pulse delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-r from-orange-500 to-green-500 p-4 rounded-full animate-bounce">
                  <Lotus className="h-12 w-12 text-white" />
                </div>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
                <span className="bg-gradient-to-r from-orange-600 via-yellow-600 to-green-600 bg-clip-text text-transparent">
                  Swasthya Bharat
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-700 font-medium mb-4">
                स्वास्थ्य भारत
              </p>
              
              <p className="text-2xl md:text-3xl text-orange-700 font-semibold mb-8 max-w-4xl mx-auto">
                "Revive the Roots: Embrace Indian Wellness & Mental Harmony"
              </p>
              
              <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                Discover the ancient wisdom of India's holistic health traditions. 
                From Ayurveda to Yoga, from traditional nutrition to mental wellness practices - 
                embark on a journey towards complete well-being rooted in our rich heritage.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/ayurveda-yoga"
                  className="bg-gradient-to-r from-orange-500 to-green-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-orange-600 hover:to-green-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center group"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/blog"
                  className="border-2 border-orange-500 text-orange-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-500 hover:text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Explore Articles
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Discover <span className="text-orange-600">Holistic Wellness</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore the three pillars of Indian wellness tradition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-orange-200 transform hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <Link
                  to={feature.link}
                  className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 group-hover:translate-x-2 transition-all duration-300"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-green-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <div className="flex justify-center mb-4">
                  <div className="bg-white bg-opacity-20 p-3 rounded-full">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-orange-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-3xl p-12 shadow-xl">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-r from-orange-500 to-green-500 p-4 rounded-full">
                <Heart className="h-8 w-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to Transform Your <span className="text-orange-600">Wellness Journey?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join thousands of others who have discovered the power of Indian wellness traditions. 
              Start your journey towards holistic health today.
            </p>
            <Link
              to="/contact"
              className="bg-gradient-to-r from-orange-500 to-green-500 text-white px-10 py-5 rounded-full font-semibold text-lg hover:from-orange-600 hover:to-green-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center"
            >
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;