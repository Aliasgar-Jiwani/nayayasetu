import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Book, ArrowRight, Loader2, Shield } from 'lucide-react';
import { analyzeUserScenario } from '../services/geminiService';
import { ScenarioResult } from '../types';

const ScenarioAnalyzer: React.FC = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ScenarioResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const analysis = await analyzeUserScenario(input);
      setResult(analysis);
    } catch (err) {
      setError("Failed to analyze scenario. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border border-orange-100">
        <div className="flex items-start gap-4">
            <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                <Shield className="w-6 h-6" />
            </div>
            <div>
                <h2 className="text-xl font-bold text-slate-800 mb-2">What To Do If...</h2>
                <p className="text-slate-600 mb-4">
                Describe a situation (e.g., "My landlord is refusing to return my deposit" or "I was stopped by traffic police unlawfully").
                Our AI will break down your rights and next steps.
                </p>
                
                <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your situation here..."
                className="w-full h-32 p-4 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent mb-4 resize-none bg-white"
                />
                
                <button
                onClick={handleAnalyze}
                disabled={loading || !input.trim()}
                className="bg-slate-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                {loading ? <Loader2 className="animate-spin w-5 h-5" /> : 'Analyze Situation'}
                </button>
            </div>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
          {error}
        </div>
      )}

      {result && (
        <div className="animate-fade-in space-y-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Summary</h3>
            <p className="text-slate-700">{result.summary}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <h3 className="flex items-center gap-2 font-bold text-blue-800 mb-4">
                <CheckCircle className="w-5 h-5" /> Your Rights
              </h3>
              <ul className="space-y-2">
                {result.rights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-blue-900 text-sm">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100">
              <h3 className="flex items-center gap-2 font-bold text-emerald-800 mb-4">
                <ArrowRight className="w-5 h-5" /> Actionable Steps
              </h3>
              <ul className="space-y-2">
                {result.steps.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-emerald-900 text-sm">
                    <span className="font-bold text-emerald-600">{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-4">
              <Book className="w-5 h-5" /> Relevant Laws
            </h3>
            <div className="flex flex-wrap gap-2">
              {result.laws.map((law, i) => (
                <span key={i} className="px-3 py-1 bg-white border border-slate-300 rounded-full text-sm font-medium text-slate-700">
                  {law}
                </span>
              ))}
            </div>
          </div>
          
          <div className="p-4 bg-yellow-50 text-yellow-800 text-sm rounded-lg flex items-start gap-3">
             <AlertTriangle className="w-5 h-5 flex-shrink-0" />
             <p>This analysis is generated by AI and is for informational purposes only. It is not a substitute for professional legal counsel. For serious matters, please consult a qualified advocate.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScenarioAnalyzer;