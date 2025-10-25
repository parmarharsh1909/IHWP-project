import React from 'react';
import { Bot as Lotus, Wind, Sun, Droplets, Users, Clock, Target } from 'lucide-react';

const AyurvedaYoga = () => {
  const doshas = [
    {
      name: "Vata",
      element: "Air & Space",
      icon: <Wind className="h-12 w-12" />,
      color: "from-blue-500 to-cyan-500",
      characteristics: ["Creative", "Energetic", "Quick thinking", "Adaptable"],
      imbalanceSymptoms: ["Anxiety", "Dry skin", "Restlessness", "Insomnia"],
      tips: ["Regular routine", "Warm foods", "Oil massage", "Gentle yoga"]
    },
    {
      name: "Pitta",
      element: "Fire & Water",
      icon: <Sun className="h-12 w-12" />,
      color: "from-orange-500 to-red-500",
      characteristics: ["Focused", "Ambitious", "Intelligent", "Natural leader"],
      imbalanceSymptoms: ["Irritability", "Inflammation", "Heartburn", "Skin issues"],
      tips: ["Cool foods", "Moderate exercise", "Avoid heat", "Meditation"]
    },
    {
      name: "Kapha",
      element: "Earth & Water",
      icon: <Droplets className="h-12 w-12" />,
      color: "from-green-500 to-teal-500",
      characteristics: ["Calm", "Stable", "Compassionate", "Strong"],
      imbalanceSymptoms: ["Weight gain", "Lethargy", "Congestion", "Depression"],
      tips: ["Light foods", "Regular exercise", "Warm spices", "Active lifestyle"]
    }
  ];

  const yogaPractices = [
    {
      name: "Hatha Yoga",
      description: "Physical postures and breathing techniques for strength and flexibility",
      benefits: ["Improves flexibility", "Builds strength", "Reduces stress", "Better posture"],
      level: "Beginner to Advanced"
    },
    {
      name: "Pranayama",
      description: "Breathing exercises to control life force and calm the mind",
      benefits: ["Reduces anxiety", "Improves focus", "Better sleep", "Emotional balance"],
      level: "All Levels"
    },
    {
      name: "Meditation",
      description: "Mindfulness practices for mental clarity and spiritual growth",
      benefits: ["Mental clarity", "Stress relief", "Self-awareness", "Inner peace"],
      level: "All Levels"
    },
    {
      name: "Vinyasa Flow",
      description: "Dynamic sequences linking movement with breath",
      benefits: ["Cardiovascular health", "Full body workout", "Mind-body connection", "Endurance"],
      level: "Intermediate"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-green-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-orange-100 to-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-orange-500 to-green-500 p-4 rounded-full">
              <Lotus className="h-16 w-16 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
              Ayurveda & Yoga
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Discover the ancient sciences of life and self-realization. 
            Ayurveda teaches us to live in harmony with nature, while Yoga unites body, mind, and spirit.
          </p>
        </div>
      </section>

      {/* Ayurveda Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Understanding <span className="text-orange-600">Ayurveda</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Ayurveda, the "science of life," is a 5,000-year-old healing system from India. 
              It emphasizes balance between mind, body, and spirit through three fundamental energies called doshas.
            </p>
          </div>

          {/* Doshas */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {doshas.map((dosha, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-orange-200 transform hover:-translate-y-2"
              >
                <div className={`w-20 h-20 bg-gradient-to-r ${dosha.color} rounded-full flex items-center justify-center text-white mb-6 mx-auto`}>
                  {dosha.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-center text-gray-900 mb-2">
                  {dosha.name}
                </h3>
                <p className="text-center text-gray-600 mb-6 font-medium">
                  {dosha.element}
                </p>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Users className="h-4 w-4 mr-2 text-green-600" />
                      Characteristics
                    </h4>
                    <ul className="space-y-1">
                      {dosha.characteristics.map((char, idx) => (
                        <li key={idx} className="text-gray-600 text-sm">• {char}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Target className="h-4 w-4 mr-2 text-red-600" />
                      Imbalance Signs
                    </h4>
                    <ul className="space-y-1">
                      {dosha.imbalanceSymptoms.map((symptom, idx) => (
                        <li key={idx} className="text-gray-600 text-sm">• {symptom}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Lotus className="h-4 w-4 mr-2 text-orange-600" />
                      Balance Tips
                    </h4>
                    <ul className="space-y-1">
                      {dosha.tips.map((tip, idx) => (
                        <li key={idx} className="text-gray-600 text-sm">• {tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Yoga Practices */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              <span className="text-green-600">Yoga</span> Practices
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Yoga, meaning "union," is a comprehensive practice that integrates physical postures, 
              breathing techniques, and meditation to achieve harmony and self-realization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {yogaPractices.map((practice, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-green-200"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-green-700">
                  {practice.name}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {practice.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Target className="h-4 w-4 mr-2 text-green-600" />
                    Benefits
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {practice.benefits.map((benefit, idx) => (
                      <div key={idx} className="text-gray-600 text-sm">• {benefit}</div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    Level: {practice.level}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Practice Tips */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-green-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Start Your Daily Practice
            </h2>
            <p className="text-xl mb-8 text-orange-100 leading-relaxed">
              Begin with just 15 minutes a day combining gentle yoga postures, breathing exercises, 
              and meditation to experience the transformative power of these ancient practices.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="text-3xl font-bold mb-2">5 min</div>
                <div className="text-orange-100">Morning Meditation</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="text-3xl font-bold mb-2">10 min</div>
                <div className="text-orange-100">Yoga Postures</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="text-3xl font-bold mb-2">5 min</div>
                <div className="text-orange-100">Breathing Practice</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AyurvedaYoga;