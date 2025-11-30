import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ArrowRight, Recycle, BarChart3, Map, ShieldCheck } from 'lucide-react';

export const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed w-full top-0 bg-white/80 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold">B</div>
            <span className="text-xl font-bold text-gray-900">BinTrack</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-brand-600 transition-colors">Features</a>
            <a href="#about" className="hover:text-brand-600 transition-colors">About Us</a>
            <Button onClick={() => navigate('/login')} variant="primary" size="sm">
              Login to System
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-brand-50 via-white to-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-600"></span>
            Smart Waste Management v1.0
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tight mb-6">
            Smarter Cities Start with <br className="hidden md:block" />
            <span className="text-brand-600">Smart Bins</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            BinTrack uses IoT sensors to monitor waste levels in real-time, optimizing collection routes, reducing costs, and keeping our city clean.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => navigate('/login')} size="lg" className="gap-2 shadow-lg shadow-brand-200">
              Get Started
              <ArrowRight size={20} />
            </Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
          
          {/* Hero Visual Mockup */}
          <div className="mt-16 relative mx-auto max-w-5xl rounded-2xl bg-gray-900 p-2 shadow-2xl">
             <div className="rounded-xl overflow-hidden bg-white aspect-[16/9] flex items-center justify-center relative">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
               <div className="z-10 text-center p-8">
                  <BarChart3 className="w-20 h-20 text-brand-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800">Real-Time Dashboard Preview</h3>
                  <p className="text-gray-500">Live monitoring of 500+ bins across the municipality.</p>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose BinTrack?</h2>
            <p className="text-gray-600 max-w-xl mx-auto">Our integrated solution connects sensors, citizens, and collectors in one ecosystem.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Recycle className="w-6 h-6 text-white" />, 
                title: "IoT Enabled Bins", 
                desc: "Ultrasonic sensors detect fill levels and send data instantly to the cloud." 
              },
              { 
                icon: <Map className="w-6 h-6 text-white" />, 
                title: "Optimized Routing", 
                desc: "Collectors receive the most efficient routes based on bin urgency." 
              },
              { 
                icon: <ShieldCheck className="w-6 h-6 text-white" />, 
                title: "Citizen Reporting", 
                desc: "Empowering the community to report damaged bins or overflows." 
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-600 rounded-lg flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2023 BinTrack System. IS104 Project.</p>
        </div>
      </footer>
    </div>
  );
};