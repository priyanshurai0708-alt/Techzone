import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, Moon, Sun, Menu, X, Cpu, Gamepad2, ArrowLeftRight, Mic, Bot, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { currentUser, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setIsMenuOpen(false);
    }
  };

  const startVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      setIsListening(true);

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        navigate(`/products?search=${encodeURIComponent(transcript)}`);
        setIsListening(false);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      alert("Voice search is not supported in this browser.");
    }
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 transition-colors duration-200">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-primary dark:text-blue-400 flex items-center gap-2">
            <Cpu className="w-8 h-8" />
            TechZone
          </Link>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 mx-8 max-w-xl relative">
            <input
              type="text"
              placeholder={isListening ? "Listening..." : "Search for gadgets..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-12 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:border-gray-700 dark:text-white transition-colors ${isListening ? 'ring-2 ring-red-500' : ''}`}
            />
            <Search className="absolute left-3 top-2.5 text-gray-400 h-5 w-5" />
            <button 
              type="button" 
              onClick={startVoiceSearch}
              className={`absolute right-3 top-2.5 ${isListening ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-primary'}`}
            >
              <Mic size={20} />
            </button>
          </form>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/products" className="font-medium hover:text-primary dark:text-gray-300">Shop</Link>
            <Link to="/ai-advisor" className="font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 flex items-center gap-1">
              <Bot size={18} /> AI Advisor
            </Link>
            <Link to="/pc-builder" className="font-medium hover:text-primary dark:text-gray-300">PC Builder</Link>
            <Link to="/comparison" className="font-medium hover:text-primary dark:text-gray-300 flex items-center gap-1">
              <ArrowLeftRight size={18} /> Compare
            </Link>
            <Link to="/quiz" className="font-medium hover:text-primary dark:text-gray-300 flex items-center gap-1">
              <Gamepad2 size={18} /> Zone
            </Link>

            <div className="flex items-center space-x-4 border-l pl-4 dark:border-gray-700">
              <button onClick={toggleTheme} className="text-gray-600 dark:text-gray-300 hover:text-primary">
                {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />}
              </button>
              
              <Link to="/cart" className="relative text-gray-600 dark:text-gray-300 hover:text-primary">
                <ShoppingCart size={22} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
                    {totalItems}
                  </span>
                )}
              </Link>
              
              {currentUser ? (
                <div className="relative group">
                  <button className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary">
                    <User size={22} />
                    <span className="text-sm font-medium max-w-[100px] truncate">{currentUser.name}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform z-50">
                    <div className="px-4 py-2 text-xs text-gray-500 dark:text-gray-400 border-b dark:border-gray-700">
                      Signed in as<br/>
                      <span className="font-medium text-gray-900 dark:text-white truncate block">{currentUser.email}</span>
                    </div>
                    <button 
                      onClick={logout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                    >
                      <LogOut size={16} /> Sign out
                    </button>
                  </div>
                </div>
              ) : (
                <Link to="/login" className="px-4 py-1.5 rounded-full bg-primary text-white text-sm font-medium hover:bg-blue-700 transition-colors">
                  Login
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-600 dark:text-gray-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 animate-fade-in">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400 h-5 w-5" />
            </div>
            <Link to="/products" className="block py-2 font-medium dark:text-white">Shop All</Link>
            <Link to="/ai-advisor" className="block py-2 font-bold text-purple-600 dark:text-purple-400">AI Advisor</Link>
            <Link to="/pc-builder" className="block py-2 font-medium dark:text-white">PC Builder</Link>
            <Link to="/comparison" className="block py-2 font-medium dark:text-white">Compare</Link>
            <Link to="/quiz" className="block py-2 font-medium dark:text-white">Tech Quiz</Link>
            <Link to="/cart" className="block py-2 font-medium dark:text-white">Cart ({totalItems})</Link>
            
            {currentUser ? (
              <>
                <div className="py-2 border-t dark:border-gray-700 mt-2">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Signed in as {currentUser.name}</p>
                  <button 
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-2 text-red-500 font-medium"
                  >
                    <LogOut size={18} /> Sign Out
                  </button>
                </div>
              </>
            ) : (
              <div className="flex gap-2 pt-2 border-t dark:border-gray-700 mt-2">
                <Link to="/login" className="flex-1 text-center py-2 rounded-lg bg-primary text-white font-medium">Login</Link>
                <Link to="/signup" className="flex-1 text-center py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:text-white font-medium">Sign Up</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;