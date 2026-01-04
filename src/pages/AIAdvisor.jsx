import React, { useState, useEffect } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Bot, Sparkles, Check, ArrowRight, RotateCcw, BrainCircuit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AIAdvisor = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recommendations, setRecommendations] = useState([]);

  // Questions for the Advisor
  const questions = [
    {
      id: 'category',
      text: "What are you looking for today?",
      options: [
        { label: "A Powerful Laptop", value: "Laptops", icon: "💻" },
        { label: "A New Smartphone", value: "Mobiles", icon: "📱" },
        { label: "Audio Gear", value: "Earbuds", icon: "🎧" },
        { label: "Smart Wearable", value: "Smartwatches", icon: "⌚" },
        { label: "Gaming Gear", value: "Gaming", icon: "🎮" } // Combined Consoles + PC Components
      ]
    },
    {
      id: 'usage',
      text: "How will you primarily use it?",
      options: [
        { label: "Professional Work", value: "Pro", icon: "💼" },
        { label: "Hardcore Gaming", value: "Gamer", icon: "🕹️" },
        { label: "Everyday Use", value: "Beginner", icon: "🏠" },
        { label: "Content Creation", value: "Pro", icon: "🎨" } // Maps to Pro for now
      ]
    },
    {
      id: 'budget',
      text: "What is your approximate budget?",
      options: [
        { label: "Budget Friendly (Under ₹20k)", value: "low", icon: "💰" },
        { label: "Mid-Range (₹20k - ₹60k)", value: "mid", icon: "💵" },
        { label: "Premium (₹60k - ₹1.5L)", value: "high", icon: "💎" },
        { label: "No Limits (₹1.5L+)", value: "ultra", icon: "🚀" }
      ]
    }
  ];

  const handleOptionSelect = (value) => {
    const currentQuestion = questions[step];
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }));

    if (step < questions.length - 1) {
      setStep(prev => prev + 1);
    } else {
      analyzeResults({ ...answers, [currentQuestion.id]: value });
    }
  };

  const analyzeResults = (finalAnswers) => {
    setIsAnalyzing(true);
    
    // Simulate AI thinking time
    setTimeout(() => {
      // Simple logic engine
      let filtered = products.filter(p => {
        // 1. Category Filter
        let catMatch = false;
        if (finalAnswers.category === 'Gaming') {
          catMatch = p.category === 'Gaming Consoles' || p.category === 'PC Components' || (p.category === 'Laptops' && p.techLevel === 'Gamer');
        } else {
          catMatch = p.category === finalAnswers.category;
        }

        // 2. Usage/TechLevel Filter
        // Map usage to techLevel loosely
        let levelMatch = true; // Default allow all if loose match
        if (finalAnswers.usage === 'Gamer') levelMatch = p.techLevel === 'Gamer' || p.techLevel === 'Pro';
        if (finalAnswers.usage === 'Pro') levelMatch = p.techLevel === 'Pro' || p.techLevel === 'Enthusiast';
        if (finalAnswers.usage === 'Beginner') levelMatch = p.techLevel === 'Beginner' || p.techLevel === 'Enthusiast';

        // 3. Price Filter
        let priceMatch = true;
        const pPrice = p.price;
        if (finalAnswers.budget === 'low') priceMatch = pPrice <= 20000;
        if (finalAnswers.budget === 'mid') priceMatch = pPrice > 20000 && pPrice <= 60000;
        if (finalAnswers.budget === 'high') priceMatch = pPrice > 60000 && pPrice <= 150000;
        if (finalAnswers.budget === 'ultra') priceMatch = pPrice > 150000;

        return catMatch && levelMatch && priceMatch;
      });

      // Fallback if too strict
      if (filtered.length === 0) {
        filtered = products.filter(p => p.category === finalAnswers.category); // Just return category matches
      }

      setRecommendations(filtered.slice(0, 3)); // Top 3
      setIsAnalyzing(false);
      setStep(questions.length); // Move to results step
    }, 2500);
  };

  const resetAdvisor = () => {
    setStep(0);
    setAnswers({});
    setRecommendations([]);
    setIsAnalyzing(false);
  };

  return (
    <div className="container mx-auto px-4 py-12 min-h-[80vh] flex flex-col items-center justify-center">
      
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-purple-100 dark:bg-purple-900 rounded-full mb-4">
          <BrainCircuit className="w-10 h-10 text-purple-600 dark:text-purple-300" />
        </div>
        <h1 className="text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
          TechZone AI Advisor
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Not sure what to buy? Let our AI analyze your needs and recommend the perfect gear for you in seconds.
        </p>
      </div>

      {/* Main Content Area */}
      <div className="w-full max-w-4xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden min-h-[400px] relative">
        
        {/* Analyzing State */}
        {isAnalyzing ? (
          <div className="absolute inset-0 z-20 bg-white dark:bg-gray-800 flex flex-col items-center justify-center p-8">
            <div className="relative mb-8">
              <div className="w-24 h-24 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
              <Bot className="absolute inset-0 m-auto text-purple-600 animate-pulse" size={40} />
            </div>
            <h2 className="text-2xl font-bold mb-2 animate-pulse dark:text-white">AI is Analyzing...</h2>
            <p className="text-gray-500 dark:text-gray-400 text-center">
              Comparing 500+ products specs against your preferences...
            </p>
            <div className="mt-6 space-y-2 w-64">
              <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 animate-progress origin-left"></div>
              </div>
            </div>
          </div>
        ) : null}

        {/* Question Wizard */}
        {step < questions.length && !isAnalyzing && (
          <div className="p-8 md:p-12 animate-fade-in">
            <div className="flex justify-between items-center mb-8">
              <span className="text-sm font-bold text-purple-600 uppercase tracking-wider">
                Step {step + 1} of {questions.length}
              </span>
              <div className="flex gap-1">
                {questions.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`h-2 w-8 rounded-full transition-colors ${idx <= step ? 'bg-purple-600' : 'bg-gray-200 dark:bg-gray-700'}`}
                  ></div>
                ))}
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-8 text-center dark:text-white">
              {questions[step].text}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {questions[step].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(option.value)}
                  className="flex items-center p-6 border-2 border-gray-100 dark:border-gray-700 rounded-xl hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-gray-700 transition-all group text-left"
                >
                  <span className="text-4xl mr-4 group-hover:scale-110 transition-transform">
                    {option.icon}
                  </span>
                  <div>
                    <h3 className="font-bold text-lg text-gray-800 dark:text-white group-hover:text-purple-700 dark:group-hover:text-purple-300">
                      {option.label}
                    </h3>
                  </div>
                  <ArrowRight className="ml-auto opacity-0 group-hover:opacity-100 text-purple-500 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results View */}
        {step === questions.length && !isAnalyzing && (
          <div className="p-8 animate-fade-in">
            <div className="text-center mb-8">
              <div className="inline-block p-2 bg-green-100 text-green-700 rounded-full mb-4">
                <Check className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold dark:text-white">We found your perfect match!</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Based on your preference for 
                <span className="font-bold text-purple-600"> {questions[0].options.find(o => o.value === answers.category)?.label}</span> and 
                <span className="font-bold text-purple-600"> {questions[2].options.find(o => o.value === answers.budget)?.label}</span> budget.
              </p>
            </div>

            {recommendations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {recommendations.map((product, idx) => (
                  <div key={product.id} className="relative transform hover:-translate-y-2 transition-transform duration-300">
                    {idx === 0 && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg z-10 flex items-center gap-1">
                        <Sparkles size={12} /> TOP CHOICE
                      </div>
                    )}
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10">
                <p className="text-xl text-gray-500">No exact matches found, but check out our full catalog!</p>
              </div>
            )}

            <div className="flex justify-center gap-4">
              <button 
                onClick={resetAdvisor}
                className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-full font-bold hover:bg-gray-300 transition-colors"
              >
                <RotateCcw size={18} /> Start Over
              </button>
              <button 
                onClick={() => navigate('/products')}
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-full font-bold hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/30"
              >
                View All Products <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AIAdvisor;
