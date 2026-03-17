/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator } from 'lucide-react';
import { solveAlphametic, Solution, Operator } from './utils/solver';

export default function App() {
  const [word1, setWord1] = useState('USSR');
  const [word2, setWord2] = useState('USA');
  const [result, setResult] = useState('PEACE');
  const [operator, setOperator] = useState<Operator>('+');
  const [solution, setSolution] = useState<Solution | null>(null);
  const [isSolving, setIsSolving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<{ time: number; iterations: number } | null>(null);

  const uniqueLetters = useMemo(() => {
    const allChars = (word1 + word2 + result).toUpperCase().split('');
    return Array.from(new Set(allChars.filter(char => /[A-Z]/.test(char))));
  }, [word1, word2, result]);

  const solve = useCallback(() => {
    if (uniqueLetters.length > 10) {
      setError('Too many unique letters. Maximum 10 unique letters allowed.');
      return;
    }

    if (!word1 || !word2 || !result) {
      setError('Please fill in all fields.');
      return;
    }

    setIsSolving(true);
    setError(null);
    setSolution(null);
    setStats(null);

    // Use setTimeout to allow UI to update before heavy computation
    setTimeout(() => {
      const { success, solution: foundSolution, iterations, time } = solveAlphametic(word1, word2, result, operator);

      setIsSolving(false);
      if (success && foundSolution) {
        setSolution(foundSolution);
        setStats({ time, iterations });
      } else {
        setError('No solution found for this equation.');
      }
    }, 50);
  }, [uniqueLetters, word1, word2, result, operator]);


  const reset = () => {
    setWord1('');
    setWord2('');
    setResult('');
    setSolution(null);
    setError(null);
    setStats(null);
  };

  const getSolvedValue = (word: string) => {
    if (!solution) return word;
    return word.toUpperCase().split('').map(char => solution[char]).join('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30 font-sans">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-indigo-600/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-emerald-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 py-12 md:py-20">
        <header className="mb-16 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-3 py-1 mb-4 text-[10px] font-mono tracking-[0.2em] uppercase border border-indigo-500/30 rounded-full bg-indigo-500/5 text-indigo-400"
          >
            Alphametic Puzzle Engine
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-serif font-light tracking-tighter text-white"
          >
            Cryptarithm <span className="text-indigo-500">Solver</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-slate-400 max-w-md mx-auto font-light leading-relaxed"
          >
            A powerful tool to solve puzzles where letters represent unique digits in mathematical equations.
          </motion.p>
        </header>

        <main className="space-y-12">
          {/* Main Equation Card */}
          <section className="glass-card rounded-3xl p-8 md:p-12 overflow-hidden relative">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 items-start relative z-10">
              {/* Operands Column */}
              <div className="space-y-8">
                {/* Word 1 */}
                <div className="space-y-2 text-right">
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">Word One</label>
                  <input
                    type="text"
                    value={word1}
                    onChange={(e) => { setWord1(e.target.value.toUpperCase().replace(/[^A-Z]/g, '')); setSolution(null); }}
                    className="w-full bg-transparent border-b border-slate-800 py-3 text-4xl font-serif text-right focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-800 text-white"
                    placeholder="USSR"
                  />
                  <AnimatePresence>
                    {solution && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-end gap-1 md:gap-2 pr-1"
                      >
                        {word1.split('').map((char, i) => (
                          <div key={i} className="w-6 md:w-8 text-center text-xl md:text-2xl font-serif text-indigo-400">
                            {solution[char]}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Word 2 */}
                <div className="space-y-2 text-right">
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">Word Two</label>
                  <input
                    type="text"
                    value={word2}
                    onChange={(e) => { setWord2(e.target.value.toUpperCase().replace(/[^A-Z]/g, '')); setSolution(null); }}
                    className="w-full bg-transparent border-b border-slate-800 py-3 text-4xl font-serif text-right focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-800 text-white"
                    placeholder="USA"
                  />
                  <AnimatePresence>
                    {solution && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-end gap-1 md:gap-2 pr-1"
                      >
                        {word2.split('').map((char, i) => (
                          <div key={i} className="w-6 md:w-8 text-center text-xl md:text-2xl font-serif text-indigo-400">
                            {solution[char]}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-end gap-4 py-4">
                  <div className="h-px flex-1 bg-slate-800" />
                  <span className="text-3xl font-serif text-slate-600">=</span>
                </div>

                {/* Result Word */}
                <div className="space-y-2 text-right">
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">Result Word</label>
                  <input
                    type="text"
                    value={result}
                    onChange={(e) => { setResult(e.target.value.toUpperCase().replace(/[^A-Z]/g, '')); setSolution(null); }}
                    className="w-full bg-transparent border-b border-slate-800 py-3 text-4xl font-serif text-right focus:outline-none focus:border-emerald-500 transition-all placeholder:text-slate-800 text-white"
                    placeholder="PEACE"
                  />
                  <AnimatePresence>
                    {solution && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-end gap-1 md:gap-2 pr-1"
                      >
                        {result.split('').map((char, i) => (
                          <div key={i} className="w-6 md:w-8 text-center text-xl md:text-2xl font-serif text-emerald-400">
                            {solution[char]}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Operator Column */}
              <div className="flex flex-col items-center pt-8">
                <div className="relative group">
                  <select
                    value={operator}
                    onChange={(e) => { setOperator(e.target.value as Operator); setSolution(null); }}
                    className="appearance-none w-14 h-14 bg-slate-800/50 border border-slate-700 rounded-2xl text-2xl font-serif text-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all hover:bg-slate-800 text-indigo-400"
                  >
                    <option value="+">+</option>
                    <option value="-">-</option>
                    <option value="*">×</option>
                  </select>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest text-slate-500 font-mono whitespace-nowrap">Op</div>
                </div>
              </div>

              {/* Action Column */}
              <div className="flex flex-col h-full justify-center pt-8 md:pt-0 space-y-4">
                <button
                  onClick={solve}
                  disabled={isSolving}
                  className={`w-full py-6 rounded-2xl text-sm font-mono uppercase tracking-[0.2em] transition-all duration-500 overflow-hidden relative group ${
                    isSolving 
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] active:scale-95'
                  }`}
                >
                  <span className="relative z-10">{isSolving ? 'Processing...' : 'Solve Equation'}</span>
                  {!isSolving && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  )}
                </button>

                <button
                  onClick={reset}
                  className="w-full py-4 text-[10px] font-mono uppercase tracking-widest text-slate-500 hover:text-slate-300 transition-colors"
                >
                  Clear Fields
                </button>

                <AnimatePresence>
                  {stats && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-2 pt-4 border-t border-slate-800"
                    >
                      <div className="flex justify-between text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                        <span>Time</span>
                        <span className="text-indigo-400">{stats.time.toFixed(2)}ms</span>
                      </div>
                      <div className="flex justify-between text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                        <span>Iterations</span>
                        <span className="text-indigo-400">{stats.iterations.toLocaleString()}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Mapping Grid Integrated into Main Card */}
            <AnimatePresence>
              {solution && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-12 pt-12 border-t border-slate-800 overflow-hidden"
                >
                  <h3 className="text-[10px] uppercase tracking-widest text-indigo-400 font-mono mb-6 text-center">Digit Mapping</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-4">
                    {Object.entries(solution).sort().map(([letter, digit]) => (
                      <div key={letter} className="bg-slate-800/30 border border-slate-700/50 p-4 rounded-xl text-center group hover:border-indigo-500/50 transition-colors">
                        <div className="text-xs font-mono text-slate-500 mb-1">{letter}</div>
                        <div className="text-3xl font-serif text-white group-hover:text-indigo-400 transition-colors">{digit}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-center text-sm font-mono"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Loading State */}
          <AnimatePresence>
            {isSolving && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8"
              >
                <div className="inline-block w-8 h-8 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-4" />
                <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Scanning unique permutations...</p>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="mt-24 pt-12 border-t border-slate-800 text-center">
          <p className="text-[10px] font-mono tracking-[0.3em] opacity-40 uppercase">
            Vibe coded by{' '}
            <a 
              href="https://www.linkedin.com/in/hansrd/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline hover:text-indigo-400 hover:opacity-100 transition-all"
            >
              Hans Dushanthakumar
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
