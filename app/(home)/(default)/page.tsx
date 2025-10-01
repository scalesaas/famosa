"use client"
import { useState, useEffect } from 'react';
import { Star, Users, Trophy, Zap, Shield, Heart, TrendingUp, Crown, Sparkles, Award, Github, Instagram, Vote, Coins, User, Menu, X, Camera, Flame, ArrowRight, Play } from 'lucide-react';
import FamosaFooter from '@/components/Footer';
import Link from 'next/link';
export default function FamosaHomepage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Dynamic gradient background */}
      <div 
        className="fixed inset-0 opacity-30 transition-all duration-1000 ease-out"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, 
            rgba(147, 51, 234, 0.15), 
            rgba(219, 39, 119, 0.1), 
            transparent 40%)`
        }}
      />

      {/* Floating Instagram logos */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 animate-float">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl">
            <Instagram className="w-6 h-6 text-white" />
          </div>
        </div>
        <div className="absolute top-40 right-20 animate-float-delayed">
          <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-red-500 rounded-xl flex items-center justify-center shadow-xl">
            <Camera className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="absolute bottom-40 left-20 animate-bounce-slow">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-xl">
            <Heart className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="absolute top-1/2 right-10 animate-pulse">
          <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl flex items-center justify-center shadow-2xl">
            <Flame className="w-7 h-7 text-white" />
          </div>
        </div>
      </div>

      {/* Floating comparison preview */}
      <div className="fixed top-20 right-10 z-10 animate-float hidden lg:block">
        <div className="bg-black/60 backdrop-blur-xl rounded-3xl p-4 border border-white/10 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center mb-2 relative">
                <User className="w-8 h-8 text-white" />
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold">
                  1.2K
                </div>
              </div>
              <div className="text-xs text-red-400 font-medium">RED</div>
            </div>
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm animate-pulse">
              VS
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mb-2 relative">
                <User className="w-8 h-8 text-white" />
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold">
                  856
                </div>
              </div>
              <div className="text-xs text-blue-400 font-medium">BLUE</div>
            </div>
          </div>
          <div className="mt-3 text-xs text-gray-400 text-center">Live Battle</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 bg-black/80 backdrop-blur-2xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl">
                  <Crown className="w-7 h-7 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-ping"></div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                  Famosa
                </h1>
                <p className="text-xs text-gray-400">Profile Battles</p>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-all hover:scale-105">Features</a>
              <a href="#battles" className="text-gray-300 hover:text-white transition-all hover:scale-105">Battles</a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition-all hover:scale-105">Pricing</a>
              <Link href="/dashboard" rel="noopener noreferrer">
              
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2.5 rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg">
                Launch App
              </button>
              </Link>
            </div>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-white/10 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-full px-4 py-2 mb-8">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-purple-300">🔥 Trending Now</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-none">
              <span className="block text-white">PROFILE</span>
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                BATTLES
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-3xl mx-auto">
              Create epic showdowns between Instagram profiles. 
              <span className="text-purple-400 font-semibold"> Let your community decide </span>
              who's the ultimate winner.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <button className="group bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 rounded-2xl text-lg font-bold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-2xl flex items-center gap-3">
                Create Battle
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group bg-white/10 backdrop-blur-sm px-8 py-4 rounded-2xl text-lg font-semibold border border-white/20 hover:bg-white/20 transition-all flex items-center gap-3">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </div>

            {/* Live stats with animation */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black text-purple-400 mb-1 counter">12.5K</div>
                <div className="text-gray-400 text-sm">Battles Created</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black text-pink-400 mb-1 counter">85K</div>
                <div className="text-gray-400 text-sm">Total Votes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black text-blue-400 mb-1 counter">3.2K</div>
                <div className="text-gray-400 text-sm">Active Users</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Battle Demo */}
      <section id="battles" className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              See It In <span className="bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent">Action</span>
            </h2>
            <p className="text-xl text-gray-300">Real battles, real votes, real excitement</p>
          </div>

          {/* Large battle showcase */}
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border border-white/10 shadow-2xl backdrop-blur-xl">
              
              {/* Battle header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-red-500/20 px-4 py-2 rounded-full mb-4">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-red-300 font-medium">LIVE BATTLE</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-100">Ultimate Influencer Showdown</h3>
              </div>

              {/* Battle arena */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                {/* Profile A */}
                <div className="lg:col-span-2">
                  <div className="bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-3xl p-6 border-2 border-red-500/30 hover:border-red-400/50 transition-all group">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="relative">
                        <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-xl">
                          <User className="w-10 h-10 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 bg-red-500 rounded-full px-2 py-1 text-xs font-bold">
                          RED
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white">@itsashish</h4>
                        <p className="text-red-300 text-sm">Content Creator</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Instagram className="w-4 h-4 text-red-400" />
                          <span className="text-xs text-gray-400">524K followers</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center mb-6">
                      <div className="text-4xl font-black text-red-400 mb-2">1,247</div>
                      <div className="text-red-300 text-sm font-medium">VOTES</div>
                      <div className="w-full bg-red-900/50 rounded-full h-3 mt-3">
                        <div className="bg-gradient-to-r from-red-500 to-pink-500 h-3 rounded-full w-3/5 shadow-lg"></div>
                      </div>
                    </div>
                    
                    <button className="w-full bg-gradient-to-r from-red-500 to-pink-500 py-4 rounded-2xl font-bold text-lg hover:from-red-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-xl group-hover:shadow-red-500/25">
                      Vote Red Team
                    </button>
                  </div>
                </div>

                {/* VS Section */}
                <div className="lg:col-span-1 flex flex-col items-center">
                  <div className="relative">
                    <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center font-black text-2xl shadow-2xl animate-pulse">
                      VS
                    </div>
                    <div className="absolute inset-0 w-24 h-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full animate-ping opacity-20"></div>
                  </div>
                  <div className="mt-4 text-center">
                    <div className="text-sm text-gray-400">Total Votes</div>
                    <div className="text-2xl font-bold text-white">2,103</div>
                  </div>
                </div>

                {/* Profile B */}
                <div className="lg:col-span-2">
                  <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl p-6 border-2 border-blue-500/30 hover:border-blue-400/50 transition-all group">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="relative">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-xl">
                          <User className="w-10 h-10 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 bg-blue-500 rounded-full px-2 py-1 text-xs font-bold">
                          BLUE
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white">@itsrohit</h4>
                        <p className="text-blue-300 text-sm">Lifestyle Influencer</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Instagram className="w-4 h-4 text-blue-400" />
                          <span className="text-xs text-gray-400">892K followers</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center mb-6">
                      <div className="text-4xl font-black text-blue-400 mb-2">856</div>
                      <div className="text-blue-300 text-sm font-medium">VOTES</div>
                      <div className="w-full bg-blue-900/50 rounded-full h-3 mt-3">
                        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full w-2/5 shadow-lg"></div>
                      </div>
                    </div>
                    
                    <button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 py-4 rounded-2xl font-bold text-lg hover:from-blue-600 hover:to-cyan-600 transition-all transform hover:scale-105 shadow-xl group-hover:shadow-blue-500/25">
                      Vote Blue Team
                    </button>
                  </div>
                </div>
              </div>

              {/* Battle stats */}
              <div className="mt-8 grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-purple-400">2.1K</div>
                  <div className="text-gray-400 text-sm">Total Votes</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-400">24h</div>
                  <div className="text-gray-400 text-sm">Time Left</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-400">127</div>
                  <div className="text-gray-400 text-sm">Shares</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - More Visual */}
      <section className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              <span className="text-white">Create Battles in</span>
              <br />
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">4 Simple Steps</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: User, title: "Login", desc: "Quick social login", color: "from-purple-500 to-pink-500", step: "01" },
              { icon: Coins, title: "Buy Token", desc: "₹50 per battle", color: "from-pink-500 to-red-500", step: "02" },
              { icon: Instagram, title: "Add Profiles", desc: "Enter usernames", color: "from-blue-500 to-cyan-500", step: "03" },
              { icon: Trophy, title: "Go Viral", desc: "Share & watch votes", color: "from-green-500 to-yellow-500", step: "04" }
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all transform hover:scale-105 hover:-translate-y-2">
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center font-black text-lg shadow-xl">
                    {item.step}
                  </div>
                  <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                  <p className="text-gray-300">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing - More Attractive */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <span className="text-white">Start Your</span>
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Battle Empire</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12">One simple price. Unlimited possibilities.</p>

          <div className="relative max-w-md mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-xl opacity-50 animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border border-white/20 backdrop-blur-xl">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <Coins className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-white">Battle Token</h3>
              <div className="text-6xl font-black text-transparent bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text mb-2">
                ₹50
              </div>
              <p className="text-gray-300 mb-8">Per epic battle</p>
              
              <div className="space-y-4 mb-8 text-left">
                {[
                  "Create unlimited battles",
                  "Real-time vote tracking",
                  "Viral sharing links",
                  "Mobile-optimized experience",
                  "24/7 battle hosting"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <span className="text-gray-200">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-4 rounded-2xl text-lg font-bold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-xl">
                Get Battle Token
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
            <span className="text-white">Ready to Create</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
              Viral Battles?
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join the ultimate social battleground. Create, share, and watch your battles go viral.
          </p>
          
          <button className="group bg-gradient-to-r from-purple-600 to-pink-600 px-12 py-5 rounded-2xl text-xl font-bold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-2xl flex items-center gap-4 mx-auto">
            Launch Famosa
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </section>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite 2s;
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite 1s;
        }
      `}</style>
      <FamosaFooter/>
    </div>
  );
}