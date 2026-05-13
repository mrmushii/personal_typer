import React, { useState,useRef } from 'react'
import {words} from "./data/data.ts"
const App = () => {
  // FIX #5: Track game statistics
  const [result,setResult] = useState<{char:string,correct:boolean,value:string}[]>([])
  const [wordsCompleted, setWordsCompleted] = useState(0) // FIX #8: Track words completed
  const [accuracy, setAccuracy] = useState(100) // FIX #9: Calculate accuracy percentage

  const wordsArr = words
  const oneWord = useRef(wordsArr[Math.ceil(Math.random() * words.length)])

  // FIX #7: Proper TypeScript event type for input handler
  const handleButtonClick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value

    // FIX #1 & #2: Move match check OUTSIDE the map loop
    if (value === oneWord.current) {
      // Word matched correctly!
      setWordsCompleted(prev => prev + 1)
      
      // Load next word
      oneWord.current = wordsArr[Math.ceil(Math.random() * words.length)]
      e.currentTarget.value = ""
      setResult([])
      return
    }

    // FIX #2: Fixed character comparison
    const comresult = value.split('').map((char: string, index: number) => {
      return {
        char,
        correct: char === oneWord.current[index],
        value
      }
    })

    // FIX #9: Calculate accuracy percentage
    if (value.length > 0) {
      const acc = Math.round((comresult.filter(r => r.correct).length / value.length) * 100)
      setAccuracy(acc)
    }

    setResult(comresult)
  }

  // FIX #4: Reset game handler
  const handleReset = () => {
    setWordsCompleted(0)
    setAccuracy(100)
    setResult([])
    oneWord.current = wordsArr[Math.ceil(Math.random() * words.length)]
  }

  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">
            Type Race
          </h1>
          <p className="text-purple-300 text-lg">Test your typing speed and accuracy</p>
        </div>

        {/* Main Card */}
        <div className="bg-slate-800 rounded-2xl shadow-2xl p-12 border border-purple-500/20">
          {/* Word Display */}
          <div className="mb-12">
            <p className="text-sm text-purple-400 uppercase tracking-widest mb-6 font-semibold">Target Word</p>
            <div className="bg-slate-900 rounded-xl p-8 border-2 border-purple-500/40">
              <h1 className="text-5xl font-bold text-purple-400 text-center tracking-wider">
                {oneWord.current}
              </h1>
            </div>
          </div>

          {/* Input Field */}
          <div className="mb-8">
            <label className="text-sm text-purple-300 uppercase tracking-widest font-semibold mb-3 block">
              Type here
            </label>
            <input 
              onChange={handleButtonClick}
              type="text" 
              className="w-full px-6 py-4 bg-slate-700 text-white text-xl rounded-lg border-2 border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-500/20 transition-all placeholder-slate-500"
              placeholder="Start typing..."
            />

            {/* FIX #3: Show character feedback */}
            {result.map((data, index) => (
              <span key={index} style={{ color: data.correct ? "green" : "red" }}>
                {data.char}
              </span>
            ))}
          </div>

          {/* Action Buttons - FIX #4: Added onClick handlers */}
          <div className="flex gap-4 justify-center">
            <button 
              onClick={handleReset}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white font-semibold rounded-lg transition-all transform hover:scale-105 active:scale-95"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Footer Stats - FIX #5 & #8 & #9: Display real stats */}
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-slate-400 text-sm uppercase tracking-wide">Words</p>
            <p className="text-white text-2xl font-bold">{wordsCompleted}</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm uppercase tracking-wide">Accuracy</p>
            <p className="text-white text-2xl font-bold">{accuracy}%</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm uppercase tracking-wide">Current</p>
            <p className="text-white text-2xl font-bold">—</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App