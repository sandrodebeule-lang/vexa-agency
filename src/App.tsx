import React from 'react';
import { useState, useRef, useEffect } from 'react';
import { 
  Target, 
  TrendingUp, 
  PenTool, 
  BarChart3, 
  CheckCircle, 
  ArrowRight,
  Star,
  Users,
  Zap,
  Shield,
  Clock,
  DollarSign
} from 'lucide-react';
import ContactModal from './components/ContactModal';
import ErrorBoundary from './components/ErrorBoundary';
import ErrorNotification from './components/ErrorNotification';
import OfflineIndicator from './components/OfflineIndicator';
import { useErrorHandler } from './hooks/useErrorHandler';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const skipLinkRef = useRef<HTMLAnchorElement>(null);
  const mainContentRef = useRef<HTMLElement>(null);
  const { error, clearError } = useErrorHandler();

  const openModal = (title: string) => {
    setModalTitle(title);
    setIsModalOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSkipToMain = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      mainContentRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  };

  // Trap focus when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  return (
    <div className="min-h-screen bg-white">
      <ErrorNotification error={error} onClose={clearError} />
      <OfflineIndicator />
      
      {/* Skip to main content link */}
      <a
        ref={skipLinkRef}
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-accent-green text-white px-4 py-2 rounded-lg font-heading font-semibold z-50 focus:outline-none focus:ring-2 focus:ring-accent-yellow focus:ring-offset-2"
        onKeyDown={handleSkipToMain}
      >
        Skip to main content
      </a>

      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50" role="navigation" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Target className="h-8 w-8 text-primary mr-3" />
              <span className="font-heading font-bold text-2xl text-primary">Vexa Agency</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button 
                onClick={() => scrollToSection('services')} 
                onKeyDown={(e) => handleKeyDown(e, () => scrollToSection('services'))}
                className="text-gray-700 hover:text-primary font-body transition-colors focus:outline-none focus:ring-2 focus:ring-accent-green focus:ring-offset-2 rounded px-2 py-1"
                aria-label="Navigate to services section"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('results')} 
                onKeyDown={(e) => handleKeyDown(e, () => scrollToSection('results'))}
                className="text-gray-700 hover:text-primary font-body transition-colors focus:outline-none focus:ring-2 focus:ring-accent-green focus:ring-offset-2 rounded px-2 py-1"
                aria-label="Navigate to results section"
              >
                Results
              </button>
              <button 
                onClick={() => scrollToSection('faq')} 
                onKeyDown={(e) => handleKeyDown(e, () => scrollToSection('faq'))}
                className="text-gray-700 hover:text-primary font-body transition-colors focus:outline-none focus:ring-2 focus:ring-accent-green focus:ring-offset-2 rounded px-2 py-1"
                aria-label="Navigate to FAQ section"
              >
                FAQ
              </button>
            </div>
            <button 
              onClick={() => openModal('Get Started with Vexa Agency')}
              onKeyDown={(e) => handleKeyDown(e, () => openModal('Get Started with Vexa Agency'))}
              className="bg-accent-green hover:bg-green-600 text-white px-6 py-2 rounded-lg font-heading font-semibold transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-accent-yellow focus:ring-offset-2"
              aria-label="Open contact form to get started"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main 
        ref={mainContentRef}
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none"
      >
        <section className="bg-gradient-to-br from-primary via-primary to-secondary-teal text-white py-20 lg:py-32" role="banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight" role="heading" aria-level={1}>
              Vexa Agency
              <span className="block text-accent-yellow">Full-stack Marketing</span>
              <span className="block">Management for Serious Growth</span>
            </h1>
            <p className="font-body text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed text-blue-100">
              We deliver transparent, data-driven marketing strategies that scale your business. 
              Custom solutions, proven ROI, and the expertise you can trust.
            </p>
            <button 
              onClick={() => openModal('Plan Your Strategy Call')}
              onKeyDown={(e) => handleKeyDown(e, () => openModal('Plan Your Strategy Call'))}
              className="bg-accent-green hover:bg-green-600 text-white px-8 py-4 rounded-lg font-heading font-bold text-lg transition-all duration-300 hover:shadow-xl transform hover:-translate-y-2 inline-flex items-center focus:outline-none focus:ring-2 focus:ring-accent-yellow focus:ring-offset-2"
              aria-label="Open contact form to plan your strategy call"
            >
              Plan Your Strategy Call
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>
      </main>

      {/* Problem & Solution Section */}
      <section className="py-20 bg-neutral" aria-labelledby="problem-solution-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="problem-solution-heading" className="font-heading font-bold text-4xl md:text-5xl text-primary mb-6">
              Stop Wasting Time & Money on Marketing That Doesn't Work
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h3 className="font-heading font-bold text-2xl text-secondary-teal mb-6">The Problems You're Facing:</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full mr-4 mt-1">
                    <Clock className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg text-gray-800">No Time to Manage Everything</h4>
                    <p className="font-body text-gray-600">You're juggling operations, sales, and marketing—something's got to give.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full mr-4 mt-1">
                    <DollarSign className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg text-gray-800">Poor ROI from Previous Agencies</h4>
                    <p className="font-body text-gray-600">You've tried agencies before, but the results never justified the investment.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full mr-4 mt-1">
                    <BarChart3 className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg text-gray-800">Lack of Clear Strategy</h4>
                    <p className="font-body text-gray-600">Random tactics without a cohesive plan that actually drives growth.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-heading font-bold text-2xl text-accent-green mb-6">The Vexa Solution:</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-full mr-4 mt-1">
                    <Shield className="h-5 w-5 text-accent-green" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg text-gray-800">100% Transparent Process</h4>
                    <p className="font-body text-gray-600">You see exactly what we do, how we do it, and the results we deliver.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-full mr-4 mt-1">
                    <TrendingUp className="h-5 w-5 text-accent-green" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg text-gray-800">Scalable, Results-Driven Management</h4>
                    <p className="font-body text-gray-600">We build systems that grow with you and deliver measurable ROI.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-full mr-4 mt-1">
                    <Users className="h-5 w-5 text-accent-green" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg text-gray-800">Custom Strategies, Not Cookie-Cutter</h4>
                    <p className="font-body text-gray-600">Every strategy is tailored to your specific business, industry, and goals.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Pillars */}
      <section id="services" className="py-20 bg-white" aria-labelledby="services-heading" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="services-heading" className="font-heading font-bold text-4xl md:text-5xl text-primary mb-6">
              Our Full-Stack Marketing Management
            </h2>
            <p className="font-body text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to dominate your market, managed by experts who understand your business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300 focus-within:transform focus-within:-translate-y-2" tabIndex={0} role="article" aria-labelledby="strategy-heading">
              <div className="bg-primary text-white p-6 rounded-2xl mb-6 group-hover:shadow-xl group-focus-within:shadow-xl transition-all duration-300">
                <Target className="h-12 w-12 mx-auto mb-4" />
                <h3 id="strategy-heading" className="font-heading font-bold text-xl mb-3">Strategy & Branding</h3>
                <p className="font-body text-sm leading-relaxed">
                  Complete market audits, strategic positioning, and brand identity that connects with your audience.
                </p>
              </div>
            </div>

            <div className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300 focus-within:transform focus-within:-translate-y-2" tabIndex={0} role="article" aria-labelledby="growth-heading">
              <div className="bg-secondary-teal text-white p-6 rounded-2xl mb-6 group-hover:shadow-xl group-focus-within:shadow-xl transition-all duration-300">
                <TrendingUp className="h-12 w-12 mx-auto mb-4" />
                <h3 id="growth-heading" className="font-heading font-bold text-xl mb-3">Growth Channels</h3>
                <p className="font-body text-sm leading-relaxed">
                  SEO, PPC, Social Ads, Email Marketing, and Marketing Automation that actually converts.
                </p>
              </div>
            </div>

            <div className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300 focus-within:transform focus-within:-translate-y-2" tabIndex={0} role="article" aria-labelledby="content-heading">
              <div className="bg-accent-green text-white p-6 rounded-2xl mb-6 group-hover:shadow-xl group-focus-within:shadow-xl transition-all duration-300">
                <PenTool className="h-12 w-12 mx-auto mb-4" />
                <h3 id="content-heading" className="font-heading font-bold text-xl mb-3">Content & Storytelling</h3>
                <p className="font-body text-sm leading-relaxed">
                  Compelling blogs, visuals, and video content that builds trust and drives action.
                </p>
              </div>
            </div>

            <div className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300 focus-within:transform focus-within:-translate-y-2" tabIndex={0} role="article" aria-labelledby="analytics-heading">
              <div className="bg-secondary-green text-white p-6 rounded-2xl mb-6 group-hover:shadow-xl group-focus-within:shadow-xl transition-all duration-300">
                <BarChart3 className="h-12 w-12 mx-auto mb-4" />
                <h3 id="analytics-heading" className="font-heading font-bold text-xl mb-3">Analytics & Optimization</h3>
                <p className="font-body text-sm leading-relaxed">
                  Real-time dashboards, conversion rate optimization, and transparent reporting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies / Social Proof */}
      <section id="results" className="py-20 bg-neutral" aria-labelledby="results-heading" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="results-heading" className="font-heading font-bold text-4xl md:text-5xl text-primary mb-6">
              Real Results for Real Businesses
            </h2>
            <p className="font-body text-xl text-gray-600 max-w-3xl mx-auto">
              Our clients don't just grow—they dominate their markets.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300 focus-within:shadow-xl" tabIndex={0} role="article" aria-label="67% lead generation increase result">
              <div className="text-accent-green text-4xl font-heading font-bold mb-2">+67%</div>
              <div className="text-gray-800 font-heading font-semibold mb-2">Lead Generation</div>
              <div className="text-gray-600 font-body text-sm">Local service business in 4 months</div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300 focus-within:shadow-xl" tabIndex={0} role="article" aria-label="$180K revenue generated result">
              <div className="text-accent-green text-4xl font-heading font-bold mb-2">$180K</div>
              <div className="text-gray-800 font-heading font-semibold mb-2">Revenue Generated</div>
              <div className="text-gray-600 font-body text-sm">B2B client in 8 months</div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300 focus-within:shadow-xl" tabIndex={0} role="article" aria-label="3.2x ROAS improvement result">
              <div className="text-accent-green text-4xl font-heading font-bold mb-2">3.2x</div>
              <div className="text-gray-800 font-heading font-semibold mb-2">ROAS Improvement</div>
              <div className="text-gray-600 font-body text-sm">E-commerce client in 6 months</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 focus-within:shadow-xl" tabIndex={0} role="article" aria-label="Client testimonial from Sarah Johnson">
              <div className="flex items-center mb-4">
                <div className="flex text-accent-yellow">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="font-body text-gray-700 mb-4">
                "Vexa helped us finally get consistent leads. Our monthly inquiries doubled in just 4 months, and the quality is much better than before."
              </p>
              <div className="font-heading font-semibold text-primary">Sarah Johnson</div>
              <div className="font-body text-sm text-gray-600">Owner, Johnson Consulting</div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 focus-within:shadow-xl" tabIndex={0} role="article" aria-label="Client testimonial from Michael Chen">
              <div className="flex items-center mb-4">
                <div className="flex text-accent-yellow">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="font-body text-gray-700 mb-4">
                "Working with Vexa was a game-changer. They're transparent about what they do and our ad spend finally started paying off consistently."
              </p>
              <div className="font-heading font-semibold text-primary">Michael Chen</div>
              <div className="font-body text-sm text-gray-600">Owner, Chen Digital Marketing</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white" aria-labelledby="faq-heading" tabIndex={-1}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="faq-heading" className="font-heading font-bold text-4xl md:text-5xl text-primary mb-6">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-neutral p-6 rounded-xl hover:shadow-lg transition-all duration-300 focus-within:shadow-lg" tabIndex={0} role="article" aria-labelledby="faq-cost">
              <h3 id="faq-cost" className="font-heading font-bold text-xl text-primary mb-3">How much does it cost?</h3>
              <p className="font-body text-gray-700">
                Our pricing varies based on your specific needs, business size, and growth goals. We offer transparent, 
                custom packages starting from $3,000/month. Every investment is tailored to maximize your ROI—no hidden fees, 
                no surprises.
              </p>
            </div>
            
            <div className="bg-neutral p-6 rounded-xl hover:shadow-lg transition-all duration-300 focus-within:shadow-lg" tabIndex={0} role="article" aria-labelledby="faq-results">
              <h3 id="faq-results" className="font-heading font-bold text-xl text-primary mb-3">When will I see results?</h3>
              <p className="font-body text-gray-700">
                Most clients see initial improvements within 30-60 days, with significant growth typically occurring 
                in months 3-6. We focus on sustainable, long-term growth rather than quick fixes that don't last.
              </p>
            </div>
            
            <div className="bg-neutral p-6 rounded-xl hover:shadow-lg transition-all duration-300 focus-within:shadow-lg" tabIndex={0} role="article" aria-labelledby="faq-process">
              <h3 id="faq-process" className="font-heading font-bold text-xl text-primary mb-3">What's the process?</h3>
              <p className="font-body text-gray-700">
                We start with a comprehensive audit of your current marketing, then develop a custom growth strategy. 
                Implementation happens in phases with regular reporting and optimization. You're involved every step 
                of the way with full transparency into our methods and results.
              </p>
            </div>
            
            <div className="bg-neutral p-6 rounded-xl hover:shadow-lg transition-all duration-300 focus-within:shadow-lg" tabIndex={0} role="article" aria-labelledby="faq-industry">
              <h3 id="faq-industry" className="font-heading font-bold text-xl text-primary mb-3">Do you work with my industry?</h3>
              <p className="font-body text-gray-700">
                We've successfully grown businesses across SaaS, e-commerce, professional services, healthcare, 
                and more. Our strategies adapt to any industry because we focus on understanding your specific 
                market and customer behavior.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary-teal" aria-labelledby="final-cta-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="final-cta-heading" className="font-heading font-bold text-4xl md:text-5xl text-white mb-6">
            Ready to Scale Your Business with Marketing That Actually Works?
          </h2>
          <p className="font-body text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Stop guessing with your marketing budget. Get a custom growth plan designed specifically for your business.
          </p>
          <button 
            onClick={() => openModal('Request Your Custom Growth Plan')}
            onKeyDown={(e) => handleKeyDown(e, () => openModal('Request Your Custom Growth Plan'))}
            className="bg-accent-green hover:bg-green-600 text-white px-10 py-4 rounded-lg font-heading font-bold text-xl transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-2 inline-flex items-center focus:outline-none focus:ring-2 focus:ring-accent-yellow focus:ring-offset-2"
            aria-label="Open contact form to request your custom growth plan"
          >
            Request Your Custom Growth Plan Today
            <Zap className="ml-3 h-6 w-6" />
          </button>
          <p className="font-body text-blue-200 text-sm mt-4">
            Free strategy session • No commitments • Results guaranteed
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Target className="h-8 w-8 text-accent-green mr-3" />
              <span className="font-heading font-bold text-2xl">Vexa Agency</span>
            </div>
            <div className="text-center md:text-right">
              <p className="font-body text-gray-400">© 2025 Vexa Agency. All rights reserved.</p>
              <p className="font-body text-gray-400">Full-stack marketing management for serious growth.</p>
            </div>
          </div>
        </div>
      </footer>

      <ContactModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalTitle}
      />
    </div>
  );
}

export default App;