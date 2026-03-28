import { useState, useEffect } from 'react'
import { Sparkles, HeartPulse, User, Calendar, Share2, Flame } from 'lucide-react'

function App() {
  const [page, setPage] = useState('landing') // landing, loading, result, match
  const [mode, setMode] = useState('solo') // solo, couple
  const [streak, setStreak] = useState(0)
  
  const [fData, setFData] = useState({
    name: '', dob: '', name2: '', dob2: ''
  })
  
  const [result, setResult] = useState(null)
  
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

  useEffect(() => {
    // Streak logic
    const lastVisit = localStorage.getItem('mojiverse_last_visit')
    const currentStreak = parseInt(localStorage.getItem('mojiverse_streak') || '0', 10)
    const today = new Date().toDateString()
    
    if (lastVisit === today) {
      setStreak(currentStreak)
    } else {
      const yesterday = new Date(Date.now() - 86400000).toDateString()
      if (lastVisit === yesterday) {
        setStreak(currentStreak + 1)
        localStorage.setItem('mojiverse_streak', (currentStreak + 1).toString())
      } else {
        setStreak(1)
        localStorage.setItem('mojiverse_streak', '1')
      }
      localStorage.setItem('mojiverse_last_visit', today)
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setPage('loading')
    
    try {
      if (mode === 'solo') {
        const res = await fetch(`${API_URL}/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ name: fData.name, dob: fData.dob })
        })
        const data = await res.json()
        if (data.success) {
          setResult(data)
          setTimeout(() => setPage('result'), 1500)
        } else {
          alert('Something went wrong!')
          setPage('landing')
        }
      } else {
        const res = await fetch(`${API_URL}/match`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            person1_name: fData.name, person1_dob: fData.dob,
            person2_name: fData.name2, person2_dob: fData.dob2
          })
        })
        const data = await res.json()
        if (data.success) {
          setResult(data)
          setTimeout(() => setPage('match'), 1500)
        } else {
          alert('Something went wrong!')
          setPage('landing')
        }
      }
    } catch (err) {
      console.error(err)
      alert('Failed to connect to the server')
      setPage('landing')
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Mojiverse Vibe',
          text: 'Check out my vibe on Mojiverse! ✨',
          url: window.location.href,
        })
      } catch (err) {
        console.log('Error sharing', err)
      }
    } else {
      alert("Sharing not supported on this browser, take a screenshot instead!")
    }
  }

  return (
    <div className="w-full min-h-screen flex flex-col items-center p-4">
      {/* Header */}
      <header className="w-full max-w-md py-6 flex justify-between items-center z-10">
        <h1 className="text-3xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-purple-400 drop-shadow-sm cursor-pointer" onClick={() => setPage('landing')}>
          Mojiverse ✨
        </h1>
        <div className="flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
          <Flame size={16} className="text-orange-400" />
          <span className="text-sm font-semibold">{streak}</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-md flex flex-col justify-center items-center z-10 w-full">
        {page === 'landing' && (
          <div className="glass-panel p-6 w-full fade-in">
            <div className="flex bg-white/10 rounded-lg p-1 mb-6">
              <button 
                type="button"
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${mode === 'solo' ? 'bg-white/20 shadow-sm' : 'text-white/70'}`}
                onClick={() => setMode('solo')}
              >
                Solo Vibe
              </button>
              <button 
                type="button"
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${mode === 'couple' ? 'bg-white/20 shadow-sm' : 'text-white/70'}`}
                onClick={() => setMode('couple')}
              >
                Couple Match
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/90 ml-1">Your Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-white/50" size={18} />
                  <input required type="text" placeholder="Enter your name" className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400/50 transition-all" value={fData.name} onChange={e => setFData({...fData, name: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/90 ml-1">Your DOB</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 text-white/50" size={18} />
                  <input required type="date" className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-400/50 transition-all" value={fData.dob} onChange={e => setFData({...fData, dob: e.target.value})} />
                </div>
              </div>
              
              {mode === 'couple' && (
                <div className="pt-4 space-y-4 border-t border-white/10 mt-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/90 ml-1">Their Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 text-white/50" size={18} />
                      <input required type="text" placeholder="Enter their name" className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400/50 transition-all" value={fData.name2} onChange={e => setFData({...fData, name2: e.target.value})} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/90 ml-1">Their DOB</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 text-white/50" size={18} />
                      <input required type="date" className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-400/50 transition-all" value={fData.dob2} onChange={e => setFData({...fData, dob2: e.target.value})} />
                    </div>
                  </div>
                </div>
              )}

              <button type="submit" className="w-full mt-6 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3.5 rounded-xl shadow-lg transform transition-transform active:scale-95 flex justify-center items-center gap-2">
                {mode === 'solo' ? <><Sparkles size={20} /> Generate My Vibe</> : <><HeartPulse size={20} /> Check Match</>}
              </button>
            </form>
          </div>
        )}

        {page === 'loading' && (
          <div className="flex flex-col items-center justify-center space-y-6 fade-in py-20">
            <div className="w-16 h-16 border-4 border-white/20 border-t-pink-400 rounded-full animate-spin"></div>
            <p className="text-lg font-medium text-white/90 animate-pulse">Reading your vibe... ✨</p>
          </div>
        )}

        {page === 'result' && result && (
          <div className="w-full flex flex-col gap-6 fade-in">
            <div id="share-card" className="glass-panel p-8 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
              
              <span className="px-4 py-1.5 bg-white/10 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-white/10">
                {result.personality}
              </span>
              
              <h2 className="text-2xl font-bold mb-4 leading-tight">{result.message}</h2>
              
              <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-6"></div>
              
              <p className="text-white/70 italic text-sm">💡 {result.hint}</p>
              
              <div className="mt-8 opacity-50 text-xs font-bold font-mono">
                MOJIVERSE AURA ID: {result.hash.substring(0,8).toUpperCase()}
              </div>
            </div>
            
            <button onClick={handleShare} className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold py-3.5 rounded-xl flex justify-center items-center gap-2 transition-colors">
              <Share2 size={20} /> Share My Aura
            </button>
            <button onClick={() => setPage('landing')} className="text-white/60 text-sm font-semibold hover:text-white/90 transition-colors">
              Generate Another
            </button>
          </div>
        )}

        {page === 'match' && result && (
          <div className="w-full flex flex-col gap-6 fade-in">
            <div id="share-card" className="glass-panel p-8 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-pink-600/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-xl font-bold shadow-lg shadow-pink-500/20 border-2 border-white/20">
                  {result.person1.charAt(0).toUpperCase()}
                </div>
                <HeartPulse size={32} className="text-pink-400 animate-pulse" />
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 flex items-center justify-center text-xl font-bold shadow-lg shadow-orange-500/20 border-2 border-white/20">
                  {result.person2.charAt(0).toUpperCase()}
                </div>
              </div>
              
              <div className="text-6xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">
                {result.score}%
              </div>
              <div className="text-sm font-semibold text-pink-300 uppercase tracking-widest mb-6">Compatibility</div>
              
              <p className="text-lg font-medium text-white/90 px-4">{result.message}</p>
            </div>
            
            <button onClick={handleShare} className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold py-3.5 rounded-xl flex justify-center items-center gap-2 transition-colors">
              <Share2 size={20} /> Share Result
            </button>
            <button onClick={() => setPage('landing')} className="text-white/60 text-sm font-semibold hover:text-white/90 transition-colors">
              Try Another Match
            </button>
          </div>
        )}
      </main>

      <footer className="mt-8 py-6 text-center text-white/40 text-sm font-medium">
        Made with ❤️ by Mohit
      </footer>
    </div>
  )
}

export default App
