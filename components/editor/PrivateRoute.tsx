// components/PrivateRoute.tsx
"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useUser } from "@/lib/store/user";
import { PersonIcon, LockClosedIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Crown, Shield, ArrowRight, Home, LogIn, Sparkles, Lock } from "lucide-react";

interface PrivateRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children, fallback }) => {
  const user = useUser((state) => state.user);
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Give some time for the user state to load
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">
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
          <div className="absolute top-20 left-10 animate-float">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl opacity-50">
              <Crown className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="absolute top-40 right-20 animate-pulse">
            <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-red-500 rounded-xl flex items-center justify-center shadow-xl opacity-30">
              <Shield className="w-4 h-4 text-white" />
            </div>
          </div>
          <div className="absolute bottom-40 left-20 animate-bounce">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-xl opacity-40">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        <div className="text-center space-y-6 z-10">
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl flex items-center justify-center mx-auto shadow-2xl">
              <Crown className="w-10 h-10 text-white animate-pulse" />
            </div>
            <div className="absolute inset-0 w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl animate-ping opacity-20 mx-auto"></div>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Loading Famosa
            </h3>
            <p className="text-gray-400">Preparing your battle arena...</p>
          </div>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent"></div>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `}</style>
      </div>
    );
  }

  // If user is not logged in, show fallback or default login prompt
  if (!user?.id) {
    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <div className="min-h-screen bg-black text-white relative overflow-hidden">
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
          <div className="absolute top-20 left-10 animate-float">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl opacity-50">
              <Crown className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="absolute top-40 right-20 animate-pulse">
            <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-red-500 rounded-xl flex items-center justify-center shadow-xl opacity-30">
              <Shield className="w-4 h-4 text-white" />
            </div>
          </div>
          <div className="absolute bottom-40 left-20 animate-bounce">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-xl opacity-40">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="absolute top-1/2 right-10 animate-pulse">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl flex items-center justify-center shadow-2xl opacity-25">
              <Lock className="w-7 h-7 text-white" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center min-h-screen p-4 relative z-10">
          <div className="w-full max-w-md">
            {/* Main card with glassmorphism effect */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-xl opacity-30 animate-pulse"></div>
              <div className="relative bg-black/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                
                {/* Header with animated icon */}
                <div className="text-center mb-8">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto shadow-2xl">
                      <Lock className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute inset-0 w-20 h-20 bg-gradient-to-br from-red-500 to-pink-500 rounded-3xl animate-ping opacity-20 mx-auto"></div>
                  </div>
                  
                  <h2 className="text-3xl font-black mb-3">
                    <span className="bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                      Battle Access
                    </span>
                  </h2>
                  <p className="text-gray-300 text-lg">
                    Join the ultimate profile battleground
                  </p>
                </div>

                {/* Description */}
                <div className="text-center mb-8 space-y-4">
                  <div className="p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl">
                    <Shield className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <p className="text-gray-300 text-sm">
                      You need to sign in to create epic battles and join the community
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span>12.5K Battles</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                      <span>85K Votes</span>
                    </div>
                  </div>
                </div>
                
                {/* Action buttons */}
                <div className="space-y-4">
                  <Link href="/login" className="block">
                    <button className="group w-full bg-gradient-to-r from-purple-600 to-pink-600 py-4 rounded-2xl text-lg font-bold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-3">
                      <LogIn className="w-5 h-5" />
                      Join the Battle
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                  
                  <Link href="/" className="block">
                    <button className="w-full bg-white/10 backdrop-blur-sm py-4 rounded-2xl text-lg font-semibold border border-white/20 hover:bg-white/20 transition-all flex items-center justify-center gap-3">
                      <Home className="w-5 h-5" />
                      Back to Home
                    </button>
                  </Link>
                </div>

                {/* Footer note */}
                <div className="mt-6 text-center">
                  <p className="text-xs text-gray-500">
                    New to Famosa? <span className="text-purple-400">Create your first battle in seconds</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `}</style>
      </div>
    );
  }

  // User is authenticated, render the protected content
  return <>{children}</>;
};

export default PrivateRoute;