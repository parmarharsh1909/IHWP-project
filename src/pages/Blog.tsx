import React, { useState } from 'react';
import { Search, Calendar, User, ArrowRight, Clock, Tag } from 'lucide-react';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const articles = [
    {
      id: 1,
      title: "Daily Yoga Routine for Beginners",
      excerpt: "Start your yoga journey with this simple 20-minute routine that includes basic asanas and breathing exercises perfect for beginners.",
      author: "Dr. Priya Sharma",
      date: "2025-01-15",
      readTime: "8 min read",
      category: "yoga",
      image: "https://images.pexels.com/photos/317155/pexels-photo-317155.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["yoga", "beginners", "daily routine", "asanas"]
    },
    {
      id: 2,
      title: "The Amazing Benefits of Turmeric",
      excerpt: "Discover how this golden spice can transform your health with its powerful anti-inflammatory and antioxidant properties.",
      author: "Ayurveda Expert Rajesh Kumar",
      date: "2025-01-12",
      readTime: "6 min read",
      category: "nutrition",
      image: "https://images.pexels.com/photos/1340116/pexels-photo-1340116.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["turmeric", "ayurveda", "superfoods", "anti-inflammatory"]
    },
    {
      id: 3,
      title: "Mindfulness for Students: Managing Academic Stress",
      excerpt: "Learn practical mindfulness techniques to help students manage stress, improve focus, and maintain mental well-being during studies.",
      author: "Dr. Anita Mehta",
      date: "2025-01-10",
      readTime: "10 min read",
      category: "mental-health",
      image: "https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["mindfulness", "students", "stress management", "meditation"]
    },
    {
      id: 4,
      title: "Pranayama: The Science of Breathing",
      excerpt: "Explore the ancient practice of pranayama and learn how controlled breathing can improve your physical and mental health.",
      author: "Yoga Master Suresh Nath",
      date: "2025-01-08",
      readTime: "7 min read",
      category: "yoga",
      image: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["pranayama", "breathing", "yoga", "wellness"]
    },
    {
      id: 5,
      title: "Seasonal Eating: Ayurvedic Approach to Nutrition",
      excerpt: "Understand how eating according to seasons can optimize your health and maintain balance in your body according to Ayurvedic principles.",
      author: "Dr. Kavita Singh",
      date: "2025-01-05",
      readTime: "9 min read",
      category: "nutrition",
      image: "https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["seasonal eating", "ayurveda", "nutrition", "health"]
    },
    {
      id: 6,
      title: "Traditional Indian Herbs for Mental Wellness",
      excerpt: "Discover powerful Indian herbs like Ashwagandha, Brahmi, and Jatamansi that can naturally support mental health and cognitive function.",
      author: "Herbalist Dr. Ramesh Patil",
      date: "2025-01-03",
      readTime: "12 min read",
      category: "mental-health",
      image: "https://images.pexels.com/photos/4198642/pexels-photo-4198642.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["herbs", "mental health", "ashwagandha", "natural remedies"]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Articles', count: articles.length },
    { id: 'yoga', name: 'Yoga & Meditation', count: articles.filter(a => a.category === 'yoga').length },
    { id: 'nutrition', name: 'Nutrition & Diet', count: articles.filter(a => a.category === 'nutrition').length },
    { id: 'mental-health', name: 'Mental Health', count: articles.filter(a => a.category === 'mental-health').length }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-green-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-orange-100 to-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
              Wellness Blog
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Explore articles on Indian wellness traditions, practical health tips, 
            and insights from experts in Ayurveda, Yoga, and Mental Health.
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search articles, topics, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-orange-500 to-green-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="mt-6 text-center text-gray-600">
            {filteredArticles.length === 0 ? (
              <p>No articles found matching your search criteria.</p>
            ) : (
              <p>
                Showing {filteredArticles.length} of {articles.length} articles
                {searchTerm && ` for "${searchTerm}"`}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article, index) => (
              <article
                key={article.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 border border-gray-100"
              >
                {/* Article Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${
                      article.category === 'yoga' ? 'bg-purple-500' :
                      article.category === 'nutrition' ? 'bg-green-500' :
                      'bg-blue-500'
                    }`}>
                      {article.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </div>
                </div>

                {/* Article Content */}
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-orange-600 transition-colors">
                    {article.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {article.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-600"
                      >
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Article Meta */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        <span className="truncate max-w-24">{article.author}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{formatDate(article.date)}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  {/* Read More Button */}
                  <div className="mt-4">
                    <button className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 group transition-all duration-300">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* No Results State */}
          {filteredArticles.length === 0 && (
            <div className="text-center py-20">
              <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <Search className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Articles Found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search terms or browse our categories to discover more content.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="bg-gradient-to-r from-orange-500 to-green-500 text-white px-6 py-3 rounded-full font-semibold hover:from-orange-600 hover:to-green-600 transition-all duration-300"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-green-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Stay Updated with Our Latest Articles
            </h2>
            <p className="text-xl mb-8 text-orange-100 leading-relaxed">
              Subscribe to our newsletter and never miss insights on Indian wellness, 
              health tips, and traditional healing practices.
            </p>
            
            <div className="max-w-md mx-auto">
              <div className="flex gap-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-full border-0 focus:ring-2 focus:ring-white focus:ring-opacity-50 text-gray-900"
                />
                <button className="bg-white text-orange-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;