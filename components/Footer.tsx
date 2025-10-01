"use client"
import { useState, useEffect } from 'react';
import { Crown, Instagram, Twitter, Github, Mail, Phone, MapPin, Heart, Star, Zap, Trophy, Users, TrendingUp, ArrowUp, ExternalLink, Send, Sparkles } from 'lucide-react';

export default function FamosaFooter() {
  const [email, setEmail] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    setEmail('');
  };

  return (
    <footer className="relative bg-black text-white overflow-hidden">
      {/* Dynamic gradient background */}
      <div 
        className="absolute inset-0 opacity-20 transition-all duration-1000 ease-out"
        style={{
          background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, 
            rgba(147, 51, 234, 0.2), 
            rgba(219, 39, 119, 0.15), 
            transparent 50%)`
        }}
      />

      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-20 animate-float-slow">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-xl opacity-60">
            <Star className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="absolute top-32 right-32 animate-bounce-gentle">
          <div className="w-6 h-6 bg-gradient-to-br from-pink-500 to-red-500 rounded-lg flex items-center justify-center shadow-lg opacity-40">
            <Heart className="w-3 h-3 text-white" />
          </div>
        </div>
        <div className="absolute bottom-20 left-1/4 animate-pulse">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl opacity-50">
            <Trophy className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="absolute top-1/2 right-20 animate-spin-slow">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl opacity-30">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="relative z-10">
   

        {/* Main footer links */}
        <div className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              
              {/* Brand section */}
              <div className="md:col-span-1">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl">
                      <Crown className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-ping opacity-75"></div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                      Famosa
                    </h3>
                    <p className="text-xs text-gray-400">Profile Battles</p>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  The ultimate platform for creating viral Instagram profile battles. 
                  Let your community decide who's the real champion.
                </p>
                
                {/* Social links */}
                <div className="flex items-center space-x-4">
                  <a href="#" className="group w-10 h-10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl flex items-center justify-center hover:from-purple-500/30 hover:to-pink-500/30 transition-all">
                    <Instagram className="w-5 h-5 text-purple-400 group-hover:text-white transition-colors" />
                  </a>
                  <a href="#" className="group w-10 h-10 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-xl flex items-center justify-center hover:from-blue-500/30 hover:to-cyan-500/30 transition-all">
                    <Twitter className="w-5 h-5 text-blue-400 group-hover:text-white transition-colors" />
                  </a>
                  <a href="#" className="group w-10 h-10 bg-gradient-to-br from-gray-500/20 to-gray-600/20 border border-gray-500/30 rounded-xl flex items-center justify-center hover:from-gray-500/30 hover:to-gray-600/30 transition-all">
                    <Github className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                  </a>
                </div>
              </div>

              {/* Product links */}
              <div>
                <h4 className="text-lg font-bold text-white mb-6">Product</h4>
                <ul className="space-y-4">
                  {['Create Battle', 'Browse Battles', 'Leaderboard', 'Analytics', 'Mobile App'].map((link, i) => (
                    <li key={i}>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 group">
                        <span className="group-hover:translate-x-1 transition-transform">{link}</span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h4 className="text-lg font-bold text-white mb-6">Resources</h4>
                <ul className="space-y-4">
                  {['Help Center', 'Community', 'Blog', 'API Docs', 'Status Page'].map((link, i) => (
                    <li key={i}>
                      <a href="#" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 group">
                        <span className="group-hover:translate-x-1 transition-transform">{link}</span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Newsletter */}
              <div>
                <h4 className="text-lg font-bold text-white mb-6">Stay Updated</h4>
                <p className="text-gray-300 mb-6">
                  Get the latest battles and platform updates delivered to your inbox.
                </p>
                
                <div className="space-y-4">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                    <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  </div>
                  <button
                    onClick={handleNewsletterSubmit}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-white/10 py-8">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              
              {/* Copyright */}
              <div className="flex items-center gap-6 text-gray-400 text-sm">
                <p>© 2024 Famosa. All rights reserved.</p>
                <div className="hidden md:flex items-center gap-1">
                  <span>Made with</span>
                  <Heart className="w-4 h-4 text-red-500 animate-pulse" />
                  <span>for creators</span>
                </div>
              </div>

              {/* Legal links */}
              <div className="flex items-center gap-6 text-gray-400 text-sm">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              </div>

              {/* Contact */}
              <div className="flex items-center gap-4 text-gray-400 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+91 9588368052</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Delhi, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-2xl hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-110 group"
        >
          <ArrowUp className="w-6 h-6 text-white group-hover:translate-y-1 transition-transform" />
        </button>
      )}

      <style jsx>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(180deg); }
        }
        @keyframes bounce-gentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-bounce-gentle {
          animation: bounce-gentle 3s ease-in-out infinite 1s;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </footer>
  );
}