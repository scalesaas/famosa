"use client"
import { useState, useEffect } from 'react';
import { Crown, Coins, Trophy, Users, TrendingUp, Plus, Instagram, Flame, Star, Heart, Zap, ArrowRight, Play, BarChart3, Eye, Share2, Vote, Calendar, Clock, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/lib/store/user';
import { getBattleAnalytics , getBattlesByCreator } from '@/lib/actions/blog';
interface Battle {
  id: string;
  title: string;
  participant_a_username: string;
  participant_b_username: string;
  participant_a_votes: number;
  participant_b_votes: number;
  total_votes: number;
  status: boolean;
  is_active: boolean;
  created_at: string;
  ends_at: string;
  slug: string;
  category: string;
  battle_duration: string;
}

export default function FamosaDashboard() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [userTokens, setUserTokens] = useState(3);
  const [battles, setBattles] = useState<Battle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dashboardStats, setDashboardStats] = useState({
    totalBattles: 0,
    activeBattles: 0,
    totalVotes: 0,
    totalViews: 0
  });

  const user = useUser((state) => state.user);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Fetch user's battles
  useEffect(() => {
    const fetchUserBattles = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Fetch user's battles
        const { data: battlesData, error: battlesError } = await getBattlesByCreator();
        
        if (battlesError) {
          throw new Error(battlesError.message);
        }

        setBattles(battlesData || []);

        // Calculate dashboard stats
        if (battlesData && battlesData.length > 0) {
          const activeBattles = battlesData.filter(b => b.is_active && b.status).length;
          const totalVotes = battlesData.reduce((sum, b) => sum + (b.total_votes || 0), 0);
          
          setDashboardStats({
            totalBattles: battlesData.length,
            activeBattles,
            totalVotes,
            totalViews: totalVotes * 4.2 // Estimated views based on votes
          });
        }

        // Optionally fetch detailed analytics
        const { data: analyticsData } = await getBattleAnalytics();
        
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load battles');
        console.error('Error fetching battles:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserBattles();
  }, [user?.id]);

  // Format time remaining
  const formatTimeRemaining = (endsAt: string) => {
    const now = new Date();
    const endTime = new Date(endsAt);
    const diff = endTime.getTime() - now.getTime();

    if (diff <= 0) return 'Ended';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `${days}d ${hours}h`;
    return `${hours}h`;
  };

  // Determine battle winner
  const getBattleWinner = (battle: Battle) => {
    if (!battle.total_votes) return 'tied';
    if (battle.participant_a_votes > battle.participant_b_votes) return 'red';
    if (battle.participant_b_votes > battle.participant_a_votes) return 'blue';
    return 'tied';
  };

  // Get battle status
  const getBattleStatus = (battle: Battle) => {
    if (!battle.is_active || new Date(battle.ends_at) < new Date()) return 'completed';
    return 'active';
  };

  // Copy battle URL to clipboard
  const copyBattleUrl = async (slug: string) => {
    const url = `${window.location.origin}/battle/${slug}`;
    await navigator.clipboard.writeText(url);
    // You might want to show a toast notification here
  };

  const dashboardSections = [
    {
      title: "My Battles",
      description: "View and manage your created battles",
      href: "/dashboard/battles",
      buttonText: "View Battles",
      count: `${dashboardStats.activeBattles} active`,
      icon: Trophy,
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-500/10 to-pink-500/10",
      borderColor: "border-purple-500/20"
    },
    {
      title: "Battle Tokens",
      description: "Purchase tokens to create new battles",
      href: "/dashboard/tokens",
      buttonText: "Buy Tokens",
      count: `${userTokens} available`,
      icon: Coins,
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-500/10 to-orange-500/10",
      borderColor: "border-yellow-500/20"
    },
    {
      title: "Analytics",
      description: "Track your battle performance and votes",
      href: "/dashboard/analytics",
      buttonText: "View Stats",
      count: `${Math.round(dashboardStats.totalViews / 1000 * 10) / 10}K views`,
      icon: BarChart3,
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-500/10 to-cyan-500/10",
      borderColor: "border-blue-500/20"
    }
  ];

  const quickActions = [
    {
      title: "Create New Battle",
      description: "Start an epic Instagram showdown",
      icon: Plus,
      color: "from-purple-600 to-pink-600",
      href: "/dashboard/battle/create"
    },
    {
      title: "Browse Battles",
      description: "Explore active community battles",
      icon: Eye,
      color: "from-blue-600 to-cyan-600",
      href: "/dashboard/browse"
    },
    {
      title: "Buy Tokens",
      description: "Get more battle tokens (₹50 each)",
      icon: Coins,
      color: "from-yellow-600 to-orange-600",
      href: "/dashboard/tokens"
    }
  ];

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

      {/* Floating elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 animate-float">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl">
            <Instagram className="w-6 h-6 text-white" />
          </div>
        </div>
        <div className="absolute bottom-32 left-20 animate-bounce-slow">
          <div className="w-8 h-8 bg-gradient-to-br from-yellow-500 to-red-500 rounded-xl flex items-center justify-center shadow-xl">
            <Flame className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="absolute top-1/2 left-10 animate-pulse">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-xl">
            <Trophy className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="relative z-10 bg-black/80 backdrop-blur-2xl border-b border-white/10 top-0">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl">
                <Crown className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-white">Dashboard</h1>
                <p className="text-gray-400">Welcome back, {user?.email?.split('@')[0] || 'Battle Creator'}!</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-xl px-4 py-2 flex items-center gap-2">
                <Coins className="w-5 h-5 text-yellow-400" />
                <span className="font-bold text-yellow-400">{userTokens} Tokens</span>
              </div>
              <Link href="/dashboard/battle/create">
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 rounded-xl font-bold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105">
                  Create Battle
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {dashboardSections.map((section, index) => (
            <Link href={section.href} key={index}>
              <div className={`bg-gradient-to-br ${section.bgColor} backdrop-blur-xl rounded-3xl p-6 border ${section.borderColor} hover:border-white/30 transition-all group cursor-pointer transform hover:scale-105`}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-r ${section.color} rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform`}>
                    <section.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black text-white">{section.count.split(' ')[0]}</div>
                    <div className="text-sm text-gray-400">{section.count.split(' ').slice(1).join(' ')}</div>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">{section.title}</h3>
                <p className="text-gray-300 mb-6 text-sm">{section.description}</p>
                
                <div className={`w-full bg-gradient-to-r ${section.color} py-3 rounded-xl font-bold text-white hover:shadow-lg transition-all flex items-center justify-center gap-2 group-hover:gap-3`}>
                  {section.buttonText}
                  <ArrowRight className="w-4 h-4 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Recent Battles */}
        <div className="bg-black/60 backdrop-blur-xl rounded-3xl border border-white/10 mb-8">
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Recent Battles</h2>
                <p className="text-gray-400">Your latest Instagram showdowns</p>
              </div>
              <Link href="/dashboard/battles">
                <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl font-medium transition-all">
                  View All
                </button>
              </Link>
            </div>
          </div>
          
          <div className="p-6">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center gap-3 text-gray-400">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span>Loading your battles...</span>
                </div>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center gap-3 text-red-400">
                  <AlertCircle className="w-6 h-6" />
                  <span>{error}</span>
                </div>
              </div>
            ) : battles.length === 0 ? (
              <div className="text-center py-12">
                <Trophy className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-300 mb-2">No battles yet</h3>
                <p className="text-gray-400 mb-6">Create your first epic Instagram showdown!</p>
                <Link href="/dashboard/battle/create">
                  <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-xl font-bold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105">
                    Create Your First Battle
                  </button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {battles.slice(0, 4).map((battle) => {
                  const status = getBattleStatus(battle);
                  const winner = getBattleWinner(battle);
                  const timeLeft = formatTimeRemaining(battle.ends_at);
                  
                  return (
                    <div key={battle.id} className="bg-gradient-to-r from-gray-900/80 to-black/80 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all group">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-3 h-3 rounded-full ${status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
                          <h3 className="text-lg font-bold text-white">@{battle.participant_a_username} vs @{battle.participant_b_username}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                            {status.toUpperCase()}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-6 text-sm text-gray-400">
                          <div className="flex items-center gap-1">
                            <Vote className="w-4 h-4" />
                            <span>{battle.total_votes?.toLocaleString() || '0'}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            <span>{Math.round((battle.total_votes || 0) * 4.2).toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{timeLeft}</span>
                          </div>
                        </div>
                      </div>

                      {/* Battle Progress */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                        {/* Red Team */}
                        <div className="text-center">
                          <div className="bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-xl p-4 border border-red-500/30">
                            <div className="text-2xl font-black text-red-400 mb-1">{battle.participant_a_votes || 0}</div>
                            <div className="text-red-300 text-sm font-medium">RED VOTES</div>
                          </div>
                        </div>

                        {/* VS */}
                        <div className="flex flex-col items-center">
                          <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center font-bold text-sm mb-2">
                            VS
                          </div>
                          <div className="w-full bg-gray-800 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full transition-all ${
                                winner === 'red' ? 'bg-gradient-to-r from-red-500 to-pink-500' : 
                                winner === 'blue' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 
                                'bg-gradient-to-r from-purple-500 to-pink-500'
                              }`}
                              style={{ 
                                width: `${battle.total_votes ? ((battle.participant_a_votes || 0) / battle.total_votes) * 100 : 50}%` 
                              }}
                            ></div>
                          </div>
                        </div>

                        {/* Blue Team */}
                        <div className="text-center">
                          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-4 border border-blue-500/30">
                            <div className="text-2xl font-black text-blue-400 mb-1">{battle.participant_b_votes || 0}</div>
                            <div className="text-blue-300 text-sm font-medium">BLUE VOTES</div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                        <div className="flex items-center gap-4">
                          <button 
                            onClick={() => copyBattleUrl(battle.slug)}
                            className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                          >
                            <Share2 className="w-4 h-4" />
                            Share
                          </button>
                          <Link href={`/dashboard/battle/${battle.id}/analytics`}>
                            <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2">
                              <BarChart3 className="w-4 h-4" />
                              Analytics
                            </button>
                          </Link>
                        </div>
                        
                        {status === 'active' && (
                          <Link href={`/battle/${battle.slug}`}>
                            <button className="bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-2 rounded-lg text-sm font-bold hover:from-green-700 hover:to-emerald-700 transition-all">
                              View Battle
                            </button>
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-black/60 backdrop-blur-xl rounded-3xl border border-white/10">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-2xl font-bold text-white mb-1">Quick Actions</h2>
            <p className="text-gray-400">Get started with your next battle</p>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {quickActions.map((action, index) => (
                <Link href={action.href} key={index}>
                  <div className={`group bg-gradient-to-br ${action.color}/10 border border-white/10 hover:border-white/30 rounded-2xl p-6 transition-all transform hover:scale-105 text-left cursor-pointer`}>
                    <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xl`}>
                      <action.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                      {action.title}
                    </h3>
                    <p className="text-gray-300 text-sm">{action.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite 1s;
        }
      `}</style>
    </div>
  );
}