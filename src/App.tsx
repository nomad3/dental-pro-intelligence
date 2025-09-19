import { useState, useEffect } from "react";
import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { Toaster } from "sonner";
import { Dashboard } from "./components/Dashboard";
import { PracticeSetup } from "./components/PracticeSetup";
import { DemoData } from "./components/DemoData";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster />
      <Authenticated>
        <AuthenticatedApp />
      </Authenticated>
      <Unauthenticated>
        <UnauthenticatedApp />
      </Unauthenticated>
    </div>
  );
}

function AuthenticatedApp() {
  const practices = useQuery(api.practices.getUserPractices);

  if (practices === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (practices.length === 0) {
    return <PracticeSetup />;
  }

  return <Dashboard practice={practices[0]} />;
}

function UnauthenticatedApp() {
  const [showDemo, setShowDemo] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);

  if (showDemo) {
    return <DemoData onClose={() => {
      setShowDemo(false);
      setShowSignIn(true);
    }} />;
  }

  if (showSignIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl font-bold">DP</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Your Platform</h1>
            <p className="text-gray-600">Enterprise intelligence for your dental practice portfolio</p>
          </div>
          <SignInForm />
          <div className="mt-6 text-center">
            <button
              onClick={() => setShowSignIn(false)}
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              ← Back to overview
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">DP</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                DentalPro Intelligence
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#solution" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Platform</a>
              <a href="#benefits" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Benefits</a>
              <a href="#results" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Results</a>
              <button 
                onClick={() => setShowDemo(true)}
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                Live Demo
              </button>
              <button 
                onClick={() => setShowSignIn(true)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
              >
                Access Platform
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-700 text-sm font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                Enterprise Practice Intelligence • Multi-Location Management
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Unified Intelligence
                <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  for Your Dental
                </span>
                Practice Portfolio
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                The first platform built specifically for <strong className="text-gray-900">dental practice investors</strong> to 
                integrate NetSuite ERP, ADP payroll, and Dental Intel analytics into a single 
                <strong className="text-gray-900"> executive intelligence dashboard</strong>.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setShowSignIn(true)}
                  className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Access Your Platform
                </button>
                <button 
                  onClick={() => setShowDemo(true)}
                  className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-gray-400 transition-colors flex items-center justify-center space-x-2"
                >
                  <span>📊</span>
                  <span>View Live Demo</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">NetSuite</div>
                  <div className="text-sm text-gray-600">Financial Intelligence</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">ADP</div>
                  <div className="text-sm text-gray-600">Workforce Analytics</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">Dental Intel</div>
                  <div className="text-sm text-gray-600">Practice Insights</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Executive Intelligence Platform</h3>
                  <p className="text-gray-600">Real-time visibility across your entire practice portfolio</p>
                </div>
                
                {/* Portfolio Metrics */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium text-gray-900">Portfolio Revenue</span>
                    <span className="text-blue-600 font-bold">$58M ARR</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="font-medium text-gray-900">Practice Locations</span>
                    <span className="text-green-600 font-bold">24 Locations</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <span className="font-medium text-gray-900">Operational Efficiency</span>
                    <span className="text-purple-600 font-bold">94.2% Score</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                    <span className="font-medium text-gray-900">Platform ROI</span>
                    <span className="text-orange-600 font-bold">1,800%</span>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <p className="text-xs text-gray-500">
                    Enterprise-grade • HIPAA Compliant • Real-time Sync
                  </p>
                </div>
              </div>
              
              {/* Floating metrics */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                <span className="text-white text-2xl">💰</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg animate-pulse">
                <span className="text-white text-xl">📈</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section id="solution" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Built for Dental Practice Investors
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The only platform that unifies your existing enterprise systems into a single, 
              powerful intelligence dashboard for multi-location practice management.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <span className="text-white text-3xl">💼</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">NetSuite Financial Intelligence</h3>
              <div className="text-3xl font-bold text-blue-600 mb-2">Real-time ERP</div>
              <p className="text-gray-600">Consolidated P&L across all locations with automated GL entries and instant financial reporting</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <span className="text-white text-3xl">👥</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">ADP Workforce Analytics</h3>
              <div className="text-3xl font-bold text-green-600 mb-2">Automated Payroll</div>
              <p className="text-gray-600">Real-time labor cost tracking and productivity metrics across your entire practice portfolio</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <span className="text-white text-3xl">📊</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Dental Intel Integration</h3>
              <div className="text-3xl font-bold text-purple-600 mb-2">Practice Insights</div>
              <p className="text-gray-600">Advanced analytics and benchmarking to optimize performance across all practice locations</p>
            </div>
          </div>

          {/* Integration Benefits */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Why Practice Investors Choose Our Platform</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">Portfolio-Wide Visibility</h4>
                    <p className="text-gray-600 text-sm">Monitor all practice locations from a single executive dashboard</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">Automated Financial Consolidation</h4>
                    <p className="text-gray-600 text-sm">Real-time P&L aggregation across all NetSuite instances</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">Operational Efficiency Tracking</h4>
                    <p className="text-gray-600 text-sm">Identify underperforming locations and optimization opportunities</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">AI-Powered Insights</h4>
                    <p className="text-gray-600 text-sm">Predictive analytics to maximize portfolio performance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & ROI */}
      <section id="benefits" className="py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Proven Results for Practice Investors</h2>
            <p className="text-xl text-gray-300">Measurable impact on operational efficiency and financial performance</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-3xl font-bold mb-6">Platform Benefits</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="text-green-400 text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-lg">85% Faster Financial Reporting</h4>
                    <p className="text-gray-300">Reduce month-end close from 15 days to 3 days</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-400 text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-lg">40 Hours Monthly Time Savings</h4>
                    <p className="text-gray-300">Eliminate manual data entry and reconciliation</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-400 text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-lg">Real-time Portfolio Monitoring</h4>
                    <p className="text-gray-300">Instant visibility into all practice performance metrics</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-400 text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-lg">Predictive Analytics</h4>
                    <p className="text-gray-300">AI-powered insights for proactive decision making</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <h4 className="text-xl font-bold mb-4">Platform ROI</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Annual Cost Savings</span>
                  <span className="font-bold text-green-400">$180,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Efficiency Improvement</span>
                  <span className="font-bold text-blue-400">94.2%</span>
                </div>
                <div className="flex justify-between">
                  <span>Payback Period</span>
                  <span className="font-bold text-purple-400">8 months</span>
                </div>
                <div className="border-t border-white/20 pt-3 mt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Platform ROI</span>
                    <span className="text-green-400">1,800%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results & Case Studies */}
      <section id="results" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Real Results from Practice Investors</h2>
            <p className="text-xl text-gray-600">See how our platform transforms multi-location practice management</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">24</div>
              <div className="text-lg font-semibold mb-2">Practice Locations</div>
              <div className="text-gray-600">Under unified management</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-green-600 mb-2">$58M</div>
              <div className="text-lg font-semibold mb-2">Revenue Managed</div>
              <div className="text-gray-600">Annual revenue under platform</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-purple-600 mb-2">85%</div>
              <div className="text-lg font-semibold mb-2">Faster Reporting</div>
              <div className="text-gray-600">Reduced close time</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-orange-600 mb-2">1,800%</div>
              <div className="text-lg font-semibold mb-2">Platform ROI</div>
              <div className="text-gray-600">Return on investment</div>
            </div>
          </div>

          {/* Success Stories */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-xl p-8 border border-blue-200">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">PD</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Premier Dental Group</div>
                  <div className="text-gray-600 text-sm">12 locations • $24M annual revenue</div>
                </div>
              </div>
              <blockquote className="text-gray-700 leading-relaxed mb-4">
                "The platform reduced our month-end close from 15 days to 3 days. 
                Real-time NetSuite consolidation gives us instant P&L visibility across all locations."
              </blockquote>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="font-bold text-green-600">85%</div>
                  <div className="text-gray-600">Faster reporting</div>
                </div>
                <div>
                  <div className="font-bold text-blue-600">$180K</div>
                  <div className="text-gray-600">Annual savings</div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-8 border border-green-200">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">SI</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Smile Innovations</div>
                  <div className="text-gray-600 text-sm">8 locations • $18M annual revenue</div>
                </div>
              </div>
              <blockquote className="text-gray-700 leading-relaxed mb-4">
                "ADP integration eliminated 40 hours of manual payroll work monthly. 
                Complete labor cost visibility across all locations in real-time."
              </blockquote>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="font-bold text-green-600">40hrs</div>
                  <div className="text-gray-600">Monthly time savings</div>
                </div>
                <div>
                  <div className="font-bold text-purple-600">18x</div>
                  <div className="text-gray-600">ROI in first year</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Practice Portfolio?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join leading dental practice investors who trust our platform for enterprise intelligence
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowSignIn(true)}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Access Your Platform
            </button>
            <button
              onClick={() => setShowDemo(true)}
              className="border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              View Live Demo
            </button>
          </div>
          <div className="mt-8 text-sm text-blue-200">
            Enterprise-grade security • HIPAA compliant • 99.9% uptime SLA
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">DP</span>
                </div>
                <span className="text-2xl font-bold">DentalPro Intelligence</span>
              </div>
              <p className="text-gray-400">
                The first unified platform for dental practice portfolio intelligence and management.
              </p>
              <div className="text-sm text-gray-500">
                Enterprise Platform • Multi-Location Management
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li>NetSuite Integration</li>
                <li>ADP Workforce Sync</li>
                <li>Dental Intel Analytics</li>
                <li>AI-Powered Insights</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Benefits</h4>
              <ul className="space-y-2 text-gray-400">
                <li>85% Faster Reporting</li>
                <li>40hrs Monthly Savings</li>
                <li>Real-time Visibility</li>
                <li>1,800% Platform ROI</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Portfolio Results</h4>
              <ul className="space-y-2 text-gray-400">
                <li>24 Practice Locations</li>
                <li>$58M Revenue Managed</li>
                <li>94.2% Efficiency Score</li>
                <li>Enterprise Security</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 DentalPro Intelligence. Enterprise practice management platform.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Platform Access</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Live Demo</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
