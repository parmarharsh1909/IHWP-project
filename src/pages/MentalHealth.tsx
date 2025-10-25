import React from 'react';
import { Brain, Heart, Bot as Lotus, Sun, Moon, Users, Shield, Zap } from 'lucide-react';

const MentalHealth = () => {
  const mentalHealthIssues = [
    {
      issue: "Stress & Anxiety",
      prevalence: "42% of Indians",
      icon: <Brain className="h-8 w-8" />,
      color: "from-blue-500 to-purple-500",
      symptoms: ["Restlessness", "Worry", "Sleep issues", "Physical tension"],
      traditionalApproach: ["Pranayama", "Meditation", "Yoga", "Ayurvedic herbs"]
    },
    {
      issue: "Depression",
      prevalence: "4.5% of population",
      icon: <Heart className="h-8 w-8" />,
      color: "from-purple-500 to-pink-500",
      symptoms: ["Persistent sadness", "Loss of interest", "Fatigue", "Hopelessness"],
      traditionalApproach: ["Community support", "Spiritual practices", "Therapy", "Lifestyle changes"]
    },
    {
      issue: "Work-Life Imbalance",
      prevalence: "68% of professionals",
      icon: <Shield className="h-8 w-8" />,
      color: "from-orange-500 to-red-500",
      symptoms: ["Burnout", "Relationship issues", "Health problems", "Low productivity"],
      traditionalApproach: ["Time management", "Mindfulness", "Family support", "Regular breaks"]
    }
  ];

  const traditionalPractices = [
    {
      name: "Vipassana Meditation",
      origin: "Buddhist tradition",
      icon: <Lotus className="h-10 w-10" />,
      color: "from-purple-600 to-indigo-600",
      description: "Insight meditation focusing on observing thoughts and sensations without judgment",
      benefits: ["Self-awareness", "Emotional regulation", "Mental clarity", "Stress reduction"],
      practice: "Start with 10 minutes daily, focusing on breath and bodily sensations"
    },
    {
      name: "Mindfulness (Sati)",
      origin: "Ancient Indian wisdom",
      icon: <Sun className="h-10 w-10" />,
      color: "from-yellow-500 to-orange-500",
      description: "Present-moment awareness practiced throughout daily activities",
      benefits: ["Reduced anxiety", "Better focus", "Emotional balance", "Life satisfaction"],
      practice: "Practice awareness during eating, walking, and daily tasks"
    },
    {
      name: "Yoga Nidra",
      origin: "Tantric tradition",
      icon: <Moon className="h-10 w-10" />,
      color: "from-blue-600 to-teal-600",
      description: "Yogic sleep technique for deep relaxation and stress relief",
      benefits: ["Deep relaxation", "Better sleep", "Trauma healing", "Mental peace"],
      practice: "20-45 minute guided sessions, preferably before sleep"
    },
    {
      name: "Satsang",
      origin: "Vedantic tradition",
      icon: <Users className="h-10 w-10" />,
      color: "from-green-600 to-emerald-600",
      description: "Gathering with like-minded people for spiritual discussions and support",
      benefits: ["Community support", "Wisdom sharing", "Emotional healing", "Spiritual growth"],
      practice: "Regular participation in spiritual or wellness communities"
    }
  ];

  const therapyBenefits = [
    {
      title: "Professional Guidance",
      description: "Trained therapists provide structured support and evidence-based techniques"
    },
    {
      title: "Safe Space",
      description: "Confidential environment to express thoughts and emotions without judgment"
    },
    {
      title: "Coping Strategies",
      description: "Learn practical tools to manage stress, anxiety, and life challenges"
    },
    {
      title: "Self-Discovery",
      description: "Gain deeper understanding of patterns, behaviors, and personal growth areas"
    },
    {
      title: "Breaking Stigma",
      description: "Normalize mental health care and encourage others to seek help when needed"
    },
    {
      title: "Preventive Care",
      description: "Address issues early before they become more serious mental health conditions"
    }
  ];

  const dailyPractices = [
    { time: "Morning", practice: "5-minute gratitude meditation", icon: <Sun className="h-5 w-5" /> },
    { time: "Midday", practice: "Mindful breathing exercise", icon: <Zap className="h-5 w-5" /> },
    { time: "Evening", practice: "Reflection and journaling", icon: <Brain className="h-5 w-5" /> },
    { time: "Night", practice: "Yoga Nidra or relaxation", icon: <Moon className="h-5 w-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-purple-100 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 rounded-full">
              <Brain className="h-16 w-16 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Mental Health & Wellness
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Embrace mental wellness through traditional Indian practices and modern therapeutic approaches. 
            Your mental health is as important as your physical health.
          </p>
        </div>
      </section>

      {/* Mental Health Issues in India */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Common Mental Health <span className="text-purple-600">Challenges</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Understanding prevalent mental health issues in India and how traditional practices 
              can complement modern treatment approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {mentalHealthIssues.map((issue, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-purple-200 transform hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${issue.color} rounded-full flex items-center justify-center text-white mb-4`}>
                  {issue.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{issue.issue}</h3>
                <p className="text-sm text-purple-600 font-medium mb-4">{issue.prevalence}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Common Symptoms:</h4>
                  <ul className="space-y-1">
                    {issue.symptoms.map((symptom, idx) => (
                      <li key={idx} className="text-sm text-gray-600">• {symptom}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-2">Traditional Approaches:</h4>
                  <div className="flex flex-wrap gap-2">
                    {issue.traditionalApproach.map((approach, idx) => (
                      <span key={idx} className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs">
                        {approach}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Importance of Therapy */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              The Importance of <span className="text-blue-600">Therapy</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Professional therapy provides essential support for mental health challenges. 
              It's a sign of strength, not weakness, to seek help when needed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {therapyBenefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-blue-600 text-white p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Remember: It's Okay to Ask for Help</h3>
              <p className="text-blue-100 leading-relaxed">
                Mental health is just as important as physical health. If you're struggling, 
                reach out to a mental health professional, trusted friend, or family member. 
                You don't have to face challenges alone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Traditional Practices */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Traditional <span className="text-green-600">Psychological</span> Practices
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Ancient Indian practices that promote mental wellness and can complement modern therapeutic approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {traditionalPractices.map((practice, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-green-200"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${practice.color} rounded-full flex items-center justify-center text-white mb-6`}>
                  {practice.icon}
                </div>
                
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{practice.name}</h3>
                  <p className="text-sm text-gray-600 font-medium">{practice.origin}</p>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">{practice.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Benefits:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {practice.benefits.map((benefit, idx) => (
                      <div key={idx} className="text-sm text-gray-600">• {benefit}</div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-2">How to Practice:</h4>
                  <p className="text-sm text-gray-600">{practice.practice}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Mental Wellness Routine */}
      <section className="py-20 bg-gradient-to-r from-purple-500 to-blue-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Daily Mental Wellness Routine
            </h2>
            <p className="text-xl mb-8 text-purple-100 leading-relaxed">
              Incorporate these simple practices into your daily routine for better mental health and emotional balance.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {dailyPractices.map((item, index) => (
                <div key={index} className="bg-white bg-opacity-10 rounded-lg p-6">
                  <div className="flex justify-center mb-3">
                    <div className="bg-white bg-opacity-20 p-2 rounded-full">
                      {item.icon}
                    </div>
                  </div>
                  <div className="text-lg font-bold mb-1">{item.time}</div>
                  <div className="text-sm text-purple-100">{item.practice}</div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-white bg-opacity-10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4">Start Small, Stay Consistent</h3>
              <p className="text-purple-100 leading-relaxed">
                Begin with just 5 minutes a day and gradually increase. Consistency matters more than duration. 
                Remember, taking care of your mental health is a lifelong journey, not a destination.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MentalHealth;