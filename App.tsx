import React, { useState } from 'react';
import { 
  Scale, 
  BookOpen, 
  ShieldAlert, 
  MessageSquare, 
  Menu, 
  X, 
  Phone, 
  GraduationCap,
  ChevronRight,
  Home
} from 'lucide-react';
import { AppSection } from './types';
import { FUNDAMENTAL_RIGHTS, FUNDAMENTAL_DUTIES, MAJOR_LAWS, HELPLINES } from './constants';
import ChatInterface from './components/ChatInterface';
import ScenarioAnalyzer from './components/ScenarioAnalyzer';
import QuizModule from './components/QuizModule';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.HOME);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { id: AppSection.HOME, label: 'Home', icon: Home },
    { id: AppSection.RIGHTS, label: 'Fundamental Rights', icon: Scale },
    { id: AppSection.DUTIES, label: 'Fundamental Duties', icon: BookOpen },
    { id: AppSection.LAWS, label: 'Major Laws', icon: ShieldAlert },
    { id: AppSection.SCENARIOS, label: 'Scenario Guide', icon: MessageSquare },
    { id: AppSection.QUIZ, label: 'Legal Quiz', icon: GraduationCap },
    { id: AppSection.HELPLINES, label: 'Emergency', icon: Phone },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case AppSection.HOME:
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-xl">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Know Your Rights, Own Your Power</h1>
              <p className="text-blue-100 text-lg mb-6 max-w-2xl">
                NyayaSetu simplifies Indian laws and constitutional rights for everyone. 
                Use our AI assistant to get answers or explore common legal scenarios.
              </p>
              <button 
                onClick={() => setActiveSection(AppSection.CHAT)}
                className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors shadow-sm flex items-center gap-2"
              >
                <MessageSquare className="w-5 h-5" /> Start Legal Chat
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div 
                onClick={() => setActiveSection(AppSection.RIGHTS)}
                className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer group"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-4 group-hover:scale-110 transition-transform">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Fundamental Rights</h3>
                <p className="text-slate-500 text-sm">Equality, freedom, religion, and more. Know what the Constitution guarantees you.</p>
              </div>

              <div 
                onClick={() => setActiveSection(AppSection.SCENARIOS)}
                className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer group"
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">What To Do If...</h3>
                <p className="text-slate-500 text-sm">Practical guides for situations like police stops, harassment, or fraud.</p>
              </div>

              <div 
                onClick={() => setActiveSection(AppSection.QUIZ)}
                className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer group"
              >
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Test Knowledge</h3>
                <p className="text-slate-500 text-sm">Take a quick AI-generated quiz to see how much you know about Indian law.</p>
              </div>
            </div>
            
            {/* Embedded Chat Preview */}
            <div className="mt-8">
                <h2 className="text-xl font-bold text-slate-800 mb-4">Quick Assistant</h2>
                <ChatInterface />
            </div>
          </div>
        );

      case AppSection.RIGHTS:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <Scale className="w-6 h-6 text-blue-600" /> Fundamental Rights
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {FUNDAMENTAL_RIGHTS.map(right => (
                <div key={right.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-slate-900">{right.title}</h3>
                    <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-500">{right.article}</span>
                  </div>
                  <p className="text-slate-600 mb-4">{right.description}</p>
                  <div className="bg-blue-50 p-4 rounded-lg text-sm">
                    <span className="font-bold text-blue-800 block mb-1">Example:</span>
                    <p className="text-blue-700">{right.example}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case AppSection.DUTIES:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-blue-600" /> Fundamental Duties
            </h2>
             <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                {FUNDAMENTAL_DUTIES.map((duty, idx) => (
                  <div key={duty.id} className={`p-6 ${idx !== 0 ? 'border-t border-slate-100' : ''}`}>
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">
                        {idx + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 mb-1">{duty.title}</h3>
                        <p className="text-slate-600 mb-2">{duty.description}</p>
                        <p className="text-sm text-slate-500 italic">e.g. {duty.example}</p>
                      </div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        );

      case AppSection.LAWS:
        return (
          <div className="space-y-6">
             <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <ShieldAlert className="w-6 h-6 text-blue-600" /> Major Laws Simplified
            </h2>
            <div className="grid gap-6">
              {MAJOR_LAWS.map(law => (
                <div key={law.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <h3 className="text-xl font-bold text-slate-900">{law.title}</h3>
                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-semibold">{law.actName}</span>
                  </div>
                  <p className="text-slate-700 mb-6">{law.simplifiedExplanation}</p>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {law.keyPoints.map((point, i) => (
                      <div key={i} className="flex items-start gap-2 bg-slate-50 p-3 rounded-lg text-sm text-slate-600">
                        <ChevronRight className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case AppSection.SCENARIOS:
        return (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <MessageSquare className="w-6 h-6 text-blue-600" /> Scenario Guide
                </h2>
                <ScenarioAnalyzer />
            </div>
        );
      
      case AppSection.CHAT:
        return (
            <div className="space-y-6 h-full">
                 <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <MessageSquare className="w-6 h-6 text-blue-600" /> Legal Assistant
                </h2>
                <div className="max-w-4xl mx-auto">
                    <ChatInterface />
                </div>
            </div>
        )
      
      case AppSection.QUIZ:
        return (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <GraduationCap className="w-6 h-6 text-blue-600" /> Knowledge Check
                </h2>
                <QuizModule />
            </div>
        )

      case AppSection.HELPLINES:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <Phone className="w-6 h-6 text-blue-600" /> Emergency Helplines
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {HELPLINES.map((line, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-red-100 shadow-sm flex flex-col items-center justify-center text-center hover:border-red-200 transition-colors">
                  <div className="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-3">
                    <Phone className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900">{line.name}</h3>
                  <p className="text-xl font-mono text-red-600 font-bold mt-1">{line.number}</p>
                </div>
              ))}
            </div>
             <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl mt-6">
                <h3 className="font-bold text-blue-900 mb-2">Note:</h3>
                <p className="text-blue-800 text-sm">
                    Always dial 112 for the Pan-India Emergency Response Support System (ERSS) which connects to Police, Fire, Health, and other services.
                </p>
            </div>
          </div>
        );

      default:
        return <div>Section not found</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar for Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:block ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Scale className="w-5 h-5" />
            </div>
            NyayaSetu
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id as AppSection);
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeSection === item.id 
                  ? 'bg-blue-600 text-white' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 w-full p-6 border-t border-slate-800">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-xs font-bold">
                 NS
              </div>
              <div>
                 <p className="text-sm font-medium">Citizen User</p>
                 <p className="text-xs text-slate-500">Free Plan</p>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-auto">
        {/* Mobile Header */}
        <header className="bg-white border-b border-slate-200 p-4 lg:hidden sticky top-0 z-40 flex items-center justify-between">
           <div className="flex items-center gap-2 font-bold text-lg text-slate-900">
            <Scale className="w-6 h-6 text-blue-600" />
            NyayaSetu
          </div>
          <button onClick={() => setIsSidebarOpen(true)} className="text-slate-600">
            <Menu className="w-6 h-6" />
          </button>
        </header>

        <div className="max-w-6xl mx-auto p-4 md:p-8">
          {renderContent()}
        </div>
        
        <footer className="max-w-6xl mx-auto p-8 text-center text-slate-400 text-sm">
            <p>&copy; 2024 NyayaSetu. Promoting Legal Awareness in India.</p>
            <p className="mt-1 text-xs">Information provided is for educational purposes only.</p>
        </footer>
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;