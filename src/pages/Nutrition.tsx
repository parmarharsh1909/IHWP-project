import React from 'react';
import { Leaf, Apple, Coffee, Clock, Star, Heart, Shield, Zap } from 'lucide-react';

const Nutrition = () => {
  const superfoods = [
    {
      name: "Turmeric",
      hindi: "हल्दी",
      icon: <Star className="h-8 w-8" />,
      color: "from-yellow-500 to-orange-500",
      benefits: ["Anti-inflammatory", "Antioxidant", "Immune booster", "Joint health"],
      usage: "Add to milk, curries, and teas"
    },
    {
      name: "Amla",
      hindi: "आंवला",
      icon: <Apple className="h-8 w-8" />,
      color: "from-green-500 to-emerald-500",
      benefits: ["Vitamin C rich", "Hair health", "Digestive aid", "Eye health"],
      usage: "Raw, juice, or pickled"
    },
    {
      name: "Tulsi",
      hindi: "तुलसी",
      icon: <Leaf className="h-8 w-8" />,
      color: "from-green-600 to-teal-600",
      benefits: ["Respiratory health", "Stress relief", "Immunity", "Detox"],
      usage: "Fresh leaves, tea, or supplements"
    },
    {
      name: "Ashwagandha",
      hindi: "अश्वगंधा",
      icon: <Shield className="h-8 w-8" />,
      color: "from-purple-500 to-indigo-500",
      benefits: ["Stress relief", "Energy boost", "Sleep quality", "Hormonal balance"],
      usage: "Powder with milk or water"
    },
    {
      name: "Ginger",
      hindi: "अदरक",
      icon: <Zap className="h-8 w-8" />,
      color: "from-orange-600 to-red-500",
      benefits: ["Digestive aid", "Anti-nausea", "Anti-inflammatory", "Metabolism boost"],
      usage: "Fresh, dried, or as tea"
    },
    {
      name: "Neem",
      hindi: "नीम",
      icon: <Heart className="h-8 w-8" />,
      color: "from-green-700 to-green-800",
      benefits: ["Blood purifier", "Skin health", "Antibacterial", "Diabetes support"],
      usage: "Leaves, oil, or supplements"
    }
  ];

  const mealPlan = [
    {
      meal: "Early Morning",
      time: "6:00 AM",
      items: ["Warm water with lemon", "1 tsp honey", "Tulsi tea"],
      benefits: "Detox and metabolism boost"
    },
    {
      meal: "Breakfast",
      time: "8:00 AM",
      items: ["Oats with almonds", "Fresh fruits", "Herbal tea"],
      benefits: "Sustained energy and fiber"
    },
    {
      meal: "Mid-Morning",
      time: "10:30 AM",
      items: ["Coconut water", "Handful of dates", "Soaked nuts"],
      benefits: "Hydration and healthy fats"
    },
    {
      meal: "Lunch",
      time: "12:30 PM",
      items: ["Brown rice/roti", "Dal", "Vegetables", "Salad", "Buttermilk"],
      benefits: "Complete nutrition and probiotics"
    },
    {
      meal: "Evening",
      time: "4:00 PM",
      items: ["Ginger tea", "Roasted chana", "Seasonal fruit"],
      benefits: "Energy boost and antioxidants"
    },
    {
      meal: "Dinner",
      time: "7:00 PM",
      items: ["Light vegetables", "Roti/rice", "Dal", "Warm milk with turmeric"],
      benefits: "Easy digestion and better sleep"
    }
  ];

  const mindfulTips = [
    {
      title: "Eat with Awareness",
      description: "Focus on your food, chew slowly, and appreciate each bite"
    },
    {
      title: "Listen to Your Body",
      description: "Eat when hungry, stop when satisfied, honor your body's signals"
    },
    {
      title: "Gratitude Practice",
      description: "Thank for your food and those who made it possible"
    },
    {
      title: "Seasonal Eating",
      description: "Choose foods that align with the current season and local climate"
    },
    {
      title: "Balanced Portions",
      description: "Fill half plate with vegetables, quarter with grains, quarter with protein"
    },
    {
      title: "Mindful Preparation",
      description: "Cook with love and positive intentions for better energy transfer"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-yellow-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-green-100 to-yellow-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-green-500 to-yellow-500 p-4 rounded-full">
              <Leaf className="h-16 w-16 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-green-600 to-yellow-600 bg-clip-text text-transparent">
              Nutrition & Diet
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Discover the healing power of Indian superfoods and traditional dietary wisdom. 
            Nourish your body with nature's bounty and embrace mindful eating practices.
          </p>
        </div>
      </section>

      {/* Indian Superfoods */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Indian <span className="text-green-600">Superfoods</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              These time-tested ingredients have been part of Indian cuisine and medicine for centuries, 
              offering incredible health benefits and natural healing properties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {superfoods.map((food, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-green-200 transform hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${food.color} rounded-full flex items-center justify-center text-white mb-4`}>
                  {food.icon}
                </div>
                
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{food.name}</h3>
                  <p className="text-sm text-gray-600 font-medium">{food.hindi}</p>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Benefits:</h4>
                  <div className="space-y-1">
                    {food.benefits.map((benefit, idx) => (
                      <div key={idx} className="text-sm text-gray-600">• {benefit}</div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-2">Usage:</h4>
                  <p className="text-sm text-gray-600">{food.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Indian Diet Plan */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Balanced <span className="text-yellow-600">Indian Diet</span> Plan
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A sample daily meal plan incorporating traditional Indian foods for optimal nutrition and digestion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mealPlan.map((meal, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-2 rounded-full mr-3">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{meal.meal}</h3>
                    <p className="text-sm text-gray-600">{meal.time}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Items:</h4>
                  <ul className="space-y-1">
                    {meal.items.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-600">• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-green-700 font-medium">{meal.benefits}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mindful Eating */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              <span className="text-orange-600">Mindful</span> Eating Practices
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transform your relationship with food through ancient Indian wisdom of conscious consumption and gratitude.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mindfulTips.map((tip, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200 hover:border-orange-300 transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">{tip.title}</h3>
                <p className="text-gray-600 leading-relaxed">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-yellow-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Start Your Nutrition Journey Today
            </h2>
            <p className="text-xl mb-8 text-green-100 leading-relaxed">
              Begin incorporating these superfoods and mindful eating practices into your daily routine. 
              Small changes can lead to significant improvements in your health and well-being.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="text-3xl font-bold mb-2">1</div>
                <div className="text-green-100">Choose 2-3 superfoods to start</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="text-3xl font-bold mb-2">2</div>
                <div className="text-green-100">Follow the meal timing</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <div className="text-3xl font-bold mb-2">3</div>
                <div className="text-green-100">Practice mindful eating daily</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Nutrition;