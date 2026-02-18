
import React, { useState, useRef } from 'react';
import { UserType, UserProfile, AIResponse, AppStep } from './types';
import { generateRoadmap } from './services/geminiService';
import { GraduationCap, Briefcase, Rocket, Download, Star } from './components/Icons';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.LANDING);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: '',
    type: UserType.SCHOOL,
    level: '',
    goal: '',
    skills: ''
  });
  const [aiData, setAiData] = useState<AIResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [rating, setRating] = useState(0);
  const resultRef = useRef<HTMLDivElement>(null);

  const startAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep(AppStep.LOADING);
    try {
      const data = await generateRoadmap(userProfile);
      setAiData(data);
      setStep(AppStep.RESULT);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred. Check your API key or connection.');
      setStep(AppStep.ERROR);
    }
  };

  const handleDownload = () => {
    if (resultRef.current) {
      const element = resultRef.current;
      const opt = {
        margin: 10,
        filename: `${userProfile.name}_roadmap.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      // @ts-ignore
      html2pdf().set(opt).from(element).save();
    }
  };

  return (
    <div className="min-h-screen text-slate-100 flex flex-col items-center justify-center p-4 md:p-8 overflow-x-hidden relative">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px]"></div>
      </div>

      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-6xl font-orbitron font-bold tracking-tighter bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent neon-text">
          AI Life Decision Simulator
        </h1>
        <p className="mt-4 text-slate-400 max-w-lg mx-auto">
          Navigate your future with precision. Powered by advanced artificial intelligence.
        </p>
      </header>

      <main className="w-full max-w-4xl">
        {step === AppStep.LANDING && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <button
              onClick={() => {
                setUserProfile({ ...userProfile, type: UserType.SCHOOL });
                setStep(AppStep.COLLECTION);
              }}
              className="bg-glass p-8 rounded-2xl flex flex-col items-center gap-6 group hover:border-cyan-400 transition-all duration-300 hover:scale-[1.02] neon-shadow"
            >
              <div className="w-20 h-20 rounded-full bg-cyan-400/10 flex items-center justify-center group-hover:bg-cyan-400/20 transition-colors">
                <GraduationCap className="w-10 h-10 text-cyan-400" />
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-orbitron font-bold">School Student</h2>
                <p className="text-slate-400 mt-2">Planning for higher education and early skills.</p>
              </div>
            </button>

            <button
              onClick={() => {
                setUserProfile({ ...userProfile, type: UserType.COLLEGE });
                setStep(AppStep.COLLECTION);
              }}
              className="bg-glass p-8 rounded-2xl flex flex-col items-center gap-6 group hover:border-purple-400 transition-all duration-300 hover:scale-[1.02] neon-shadow"
            >
              <div className="w-20 h-20 rounded-full bg-purple-400/10 flex items-center justify-center group-hover:bg-purple-400/20 transition-colors">
                <Briefcase className="w-10 h-10 text-purple-400" />
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-orbitron font-bold">College Student</h2>
                <p className="text-slate-400 mt-2">Career transitions, startups, and specializations.</p>
              </div>
            </button>
          </div>
        )}

        {step === AppStep.COLLECTION && (
          <div className="bg-glass p-8 md:p-12 rounded-2xl shadow-2xl animate-in zoom-in-95 duration-500">
            <button 
              onClick={() => setStep(AppStep.LANDING)}
              className="text-slate-500 hover:text-white mb-6 transition-colors flex items-center gap-2"
            >
              ← Back to selection
            </button>
            <h2 className="text-3xl font-orbitron font-bold mb-8 flex items-center gap-3">
              <Rocket className="text-cyan-400" /> 
              Define Your Journey
            </h2>
            <form onSubmit={startAnalysis} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                  <input
                    required
                    type="text"
                    value={userProfile.name}
                    onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    {userProfile.type === UserType.SCHOOL ? 'Current Grade' : 'Current Year/Degree'}
                  </label>
                  <input
                    required
                    type="text"
                    value={userProfile.level}
                    onChange={(e) => setUserProfile({ ...userProfile, level: e.target.value })}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
                    placeholder={userProfile.type === UserType.SCHOOL ? 'e.g. 10th Grade' : 'e.g. 3rd Year CS'}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Primary Goal</label>
                <input
                  required
                  type="text"
                  value={userProfile.goal}
                  onChange={(e) => setUserProfile({ ...userProfile, goal: e.target.value })}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
                  placeholder="e.g. Become a Neurosurgeon, Launch a FinTech Startup"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Skills & Interests</label>
                <textarea
                  required
                  rows={4}
                  value={userProfile.skills}
                  onChange={(e) => setUserProfile({ ...userProfile, skills: e.target.value })}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all resize-none"
                  placeholder="e.g. Python, Public Speaking, Biology, Design, Gaming"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 py-4 rounded-lg font-orbitron font-bold text-lg transition-all transform hover:scale-[1.02] shadow-xl"
              >
                Generate Future Roadmap
              </button>
            </form>
          </div>
        )}

        {step === AppStep.LOADING && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="relative w-32 h-32 mb-8">
              <div className="absolute inset-0 rounded-full border-4 border-cyan-400/20 border-t-cyan-400 animate-spin"></div>
              <div className="absolute inset-4 rounded-full border-4 border-purple-500/20 border-t-purple-500 animate-spin [animation-duration:1.5s]"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Rocket className="w-10 h-10 text-cyan-400 animate-bounce" />
              </div>
            </div>
            <h2 className="text-2xl font-orbitron text-center">Simulating Life Path...</h2>
            <p className="text-slate-400 mt-4">Computing optimal decision trees and learning resources.</p>
          </div>
        )}

        {step === AppStep.ERROR && (
          <div className="bg-red-950/20 border border-red-500/50 p-8 rounded-2xl text-center max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-red-400 mb-4">Simulation Failed</h2>
            <p className="text-slate-300 mb-6">{error}</p>
            <button
              onClick={() => setStep(AppStep.COLLECTION)}
              className="bg-red-500 hover:bg-red-600 px-6 py-2 rounded-lg font-bold transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {step === AppStep.RESULT && aiData && (
          <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div ref={resultRef} id="roadmap-content" className="space-y-8 bg-slate-900/30 p-2 md:p-0 rounded-3xl">
              {/* Profile Card */}
              <div className="bg-glass p-8 rounded-2xl border-l-4 border-cyan-400 shadow-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-3xl font-orbitron font-bold">Hello, {userProfile.name}</h2>
                    <p className="text-cyan-400 font-medium tracking-wide mt-1">{userProfile.goal}</p>
                  </div>
                  <div className="hidden md:block">
                     <button 
                      onClick={handleDownload}
                      className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors border border-white/5 no-print"
                    >
                      <Download className="w-4 h-4" /> Download PDF
                    </button>
                  </div>
                </div>
                <div className="italic text-slate-300 border-t border-slate-700 pt-6 text-lg">
                  "{aiData.quote}"
                </div>
              </div>

              {/* Roadmap */}
              <div className="grid grid-cols-1 gap-6">
                <h3 className="text-2xl font-orbitron font-bold text-cyan-400 px-2">Actionable Roadmap</h3>
                {aiData.roadmap.map((item, idx) => (
                  <div key={idx} className="bg-glass p-6 rounded-2xl border border-slate-700 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-3 text-6xl font-orbitron font-black text-slate-800 pointer-events-none group-hover:text-slate-700/50 transition-colors">
                      {idx + 1}
                    </div>
                    <div className="relative z-10">
                      <h4 className="text-xl font-bold text-purple-400 mb-4">{item.step}</h4>
                      <ul className="space-y-3 mb-6">
                        {item.items.map((task, tidx) => (
                          <li key={tidx} className="flex gap-3 text-slate-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></span>
                            {task}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-3">
                        {item.resources.map((res, ridx) => (
                          <a
                            key={ridx}
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-bold uppercase tracking-wider bg-slate-800 hover:bg-cyan-900/40 text-cyan-300 border border-cyan-900 px-3 py-1.5 rounded-md transition-colors no-print"
                          >
                            🔗 {res.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Schedule */}
              <div className="space-y-6 overflow-x-auto">
                <h3 className="text-2xl font-orbitron font-bold text-purple-400 px-2">Optimized Weekly Schedule</h3>
                <div className="min-w-[600px] bg-glass rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-800/50">
                        <th className="p-4 font-orbitron text-cyan-400 w-32 border-b border-slate-700">Day</th>
                        <th className="p-4 font-orbitron text-cyan-400 border-b border-slate-700">Priority Tasks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {aiData.schedule.map((day, idx) => (
                        <tr key={idx} className="hover:bg-white/5 transition-colors border-b border-slate-800 last:border-0">
                          <td className="p-4 font-bold text-slate-300 align-top">{day.day}</td>
                          <td className="p-4 text-slate-400">
                            <ul className="list-disc list-inside space-y-1">
                              {day.tasks.map((task, tidx) => (
                                <li key={tidx}>{task}</li>
                              ))}
                            </ul>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Post-Result Controls */}
            <div className="mt-12 text-center space-y-8 bg-glass p-8 rounded-2xl no-print">
              <div>
                <h4 className="text-xl font-orbitron font-bold mb-4">How useful was this simulation?</h4>
                <div className="flex justify-center gap-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} filled={rating >= s} onClick={() => setRating(s)} />
                  ))}
                </div>
                {rating > 0 && <p className="mt-4 text-cyan-400 font-bold animate-bounce">Thank you for your feedback!</p>}
              </div>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                 <button 
                  onClick={handleDownload}
                  className="w-full md:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 px-8 py-3 rounded-xl font-bold transition-all shadow-lg"
                >
                  <Download className="w-5 h-5" /> Save as PDF
                </button>
                <button 
                  onClick={() => {
                    setStep(AppStep.LANDING);
                    setRating(0);
                  }}
                  className="w-full md:w-auto text-slate-400 hover:text-white transition-colors py-3"
                >
                  Start New Journey
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-16 py-8 text-center text-slate-600 text-sm border-t border-slate-900 w-full max-w-4xl no-print">
        <p>© {new Date().getFullYear()} AI Life Decision Simulator. Built with Gemini AI.</p>
        <p className="mt-1">For educational purposes only. Follow your dreams, but do your own research.</p>
      </footer>

      {/* Printer CSS adjustment */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; color: black !important; }
          .bg-glass { background: white !important; border: 1px solid #ddd !important; box-shadow: none !important; color: black !important; }
          .text-slate-100, .text-slate-300, .text-slate-400 { color: black !important; }
          .text-cyan-400, .text-purple-400 { color: black !important; font-weight: bold; }
          .bg-slate-900\\/30 { background: white !important; }
          .font-orbitron { font-family: 'Inter', sans-serif !important; }
        }
      `}</style>
    </div>
  );
};

export default App;
