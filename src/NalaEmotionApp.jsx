import React, { useState, useEffect } from 'react';
import { Heart, TrendingUp, Play, MessageCircle, BarChart3, Calendar } from 'lucide-react';

const NalaEmotionApp = () => {
  const [currentView, setCurrentView] = useState('home');
  const [todayEmotion, setTodayEmotion] = useState(null);
  const [emotionHistory, setEmotionHistory] = useState([]);
  const [showNalaReaction, setShowNalaReaction] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [chatMessages, setChatMessages] = useState([
    { sender: 'nala', text: '¡Hola! Soy Nala 🐾 Estoy aquí para escucharte y apoyarte. ¿Cómo te sientes hoy?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const emotions = [
    { id: 'happy', name: 'Feliz', color: '#FFD93D', face: 1 },
    { id: 'sad', name: 'Triste', color: '#6C9BCF', face: 2 },
    { id: 'angry', name: 'Enojado', color: '#FF6B6B', face: 3 },
    { id: 'anxious', name: 'Ansioso', color: '#A66CFF', face: 4 },
    { id: 'calm', name: 'Tranquilo', color: '#95E1D3', face: 5 }
  ];

  const games = [
    { id: 'breathing', name: 'Respiración Guiada', icon: '🫁', description: 'Ejercicio de respiración profunda' },
    { id: 'meditation', name: 'Meditación', icon: '🧘', description: 'Calma tu mente' },
    { id: 'gratitude', name: 'Diario de Gratitud', icon: '📝', description: 'Escribe 3 cosas positivas' },
    { id: 'music', name: 'Música Relajante', icon: '🎵', description: 'Sonidos naturales' }
  ];

  useEffect(() => {
    const today = new Date().toDateString();
    const todayEntry = emotionHistory.find(entry => entry.date === today);
    if (todayEntry) {
      setTodayEmotion(todayEntry.emotion);
    } else {
      setTodayEmotion(null);
    }
  }, [emotionHistory]);

  const getEmotionForDate = (date) => {
    const dateStr = date.toDateString();
    const entry = emotionHistory.find(entry => entry.date === dateStr);
    return entry ? entry.emotion : null;
  };

  const handleEmotionSelect = (emotionId, forDate = new Date()) => {
    const dateStr = forDate.toDateString();
    const emotion = emotions.find(e => e.id === emotionId);
    
    const newEntry = {
      date: dateStr,
      emotion: emotion,
      timestamp: forDate.toISOString()
    };

    setEmotionHistory(prev => {
      const filtered = prev.filter(entry => entry.date !== dateStr);
      return [...filtered, newEntry].sort((a, b) => 
        new Date(a.timestamp) - new Date(b.timestamp)
      );
    });

    const today = new Date().toDateString();
    if (dateStr === today) {
      setTodayEmotion(emotion);
    }

    setShowNalaReaction(true);
    
    setTimeout(() => {
      setShowNalaReaction(false);
      setCurrentView('home');
    }, 3000);
  };

  const NalaFace = ({ emotion }) => {
    const faces = {
      1: ( // Feliz
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <circle cx="100" cy="100" r="90" fill="#FFA726"/>
          <circle cx="100" cy="100" r="75" fill="#FFB74D"/>
          <path d="M 70 50 Q 65 35 50 30 L 45 25 Q 40 35 45 45 Q 55 50 70 50" fill="#FFA726"/>
          <path d="M 130 50 Q 135 35 150 30 L 155 25 Q 160 35 155 45 Q 145 50 130 50" fill="#FFA726"/>
          <ellipse cx="60" cy="55" rx="35" ry="40" fill="#FFEAA7"/>
          <ellipse cx="140" cy="55" rx="35" ry="40" fill="#FFEAA7"/>
          <path d="M 70 75 Q 75 70 80 75" stroke="#2C3E50" strokeWidth="3" fill="none"/>
          <path d="M 120 75 Q 125 70 130 75" stroke="#2C3E50" strokeWidth="3" fill="none"/>
          <circle cx="75" cy="85" r="5" fill="#2C3E50"/>
          <circle cx="125" cy="85" r="5" fill="#2C3E50"/>
          <circle cx="100" cy="105" r="8" fill="#2C3E50"/>
          <path d="M 100 105 L 100 120" stroke="#2C3E50" strokeWidth="3"/>
          <path d="M 70 130 Q 100 145 130 130" stroke="#2C3E50" strokeWidth="4" fill="none"/>
          <path d="M 50 110 Q 40 120 50 125" fill="#FFE0B2"/>
        </svg>
      ),
      2: ( // Triste
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <circle cx="100" cy="100" r="90" fill="#FFA726"/>
          <circle cx="100" cy="100" r="75" fill="#FFB74D"/>
          <path d="M 70 50 Q 65 35 50 30 L 45 25 Q 40 35 45 45 Q 55 50 70 50" fill="#FFA726"/>
          <path d="M 130 50 Q 135 35 150 30 L 155 25 Q 160 35 155 45 Q 145 50 130 50" fill="#FFA726"/>
          <ellipse cx="60" cy="55" rx="35" ry="40" fill="#FFEAA7"/>
          <ellipse cx="140" cy="55" rx="35" ry="40" fill="#FFEAA7"/>
          <path d="M 70 85 Q 75 90 80 85" stroke="#2C3E50" strokeWidth="3" fill="none"/>
          <path d="M 120 85 Q 125 90 130 85" stroke="#2C3E50" strokeWidth="3" fill="none"/>
          <circle cx="75" cy="90" r="4" fill="#2C3E50"/>
          <circle cx="125" cy="90" r="4" fill="#2C3E50"/>
          <circle cx="100" cy="105" r="8" fill="#2C3E50"/>
          <path d="M 100 105 L 100 120" stroke="#2C3E50" strokeWidth="3"/>
          <path d="M 70 140 Q 100 125 130 140" stroke="#2C3E50" strokeWidth="4" fill="none"/>
          <path d="M 78 95 Q 80 105 82 95" stroke="#6FBAFF" strokeWidth="2" fill="none"/>
        </svg>
      ),
      3: ( // Enojado
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <circle cx="100" cy="100" r="90" fill="#FFA726"/>
          <circle cx="100" cy="100" r="75" fill="#FFB74D"/>
          <path d="M 70 50 Q 65 35 50 30 L 45 25 Q 40 35 45 45 Q 55 50 70 50" fill="#FFA726"/>
          <path d="M 130 50 Q 135 35 150 30 L 155 25 Q 160 35 155 45 Q 145 50 130 50" fill="#FFA726"/>
          <ellipse cx="60" cy="55" rx="35" ry="40" fill="#FFEAA7"/>
          <ellipse cx="140" cy="55" rx="35" ry="40" fill="#FFEAA7"/>
          <path d="M 60 75 L 85 85" stroke="#2C3E50" strokeWidth="4" fill="none"/>
          <path d="M 140 75 L 115 85" stroke="#2C3E50" strokeWidth="4" fill="none"/>
          <circle cx="75" cy="90" r="5" fill="#2C3E50"/>
          <circle cx="125" cy="90" r="5" fill="#2C3E50"/>
          <circle cx="100" cy="105" r="8" fill="#2C3E50"/>
          <path d="M 100 105 L 100 120" stroke="#2C3E50" strokeWidth="3"/>
          <rect x="75" y="130" width="50" height="8" rx="4" fill="#2C3E50"/>
        </svg>
      ),
      4: ( // Ansioso
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <circle cx="100" cy="100" r="90" fill="#FFA726"/>
          <circle cx="100" cy="100" r="75" fill="#FFB74D"/>
          <path d="M 70 50 Q 65 35 50 30 L 45 25 Q 40 35 45 45 Q 55 50 70 50" fill="#FFA726"/>
          <path d="M 130 50 Q 135 35 150 30 L 155 25 Q 160 35 155 45 Q 145 50 130 50" fill="#FFA726"/>
          <ellipse cx="60" cy="55" rx="35" ry="40" fill="#FFEAA7"/>
          <ellipse cx="140" cy="55" rx="35" ry="40" fill="#FFEAA7"/>
          <path d="M 65 78 Q 70 75 75 78" stroke="#2C3E50" strokeWidth="3" fill="none"/>
          <path d="M 125 78 Q 130 75 135 78" stroke="#2C3E50" strokeWidth="3" fill="none"/>
          <circle cx="72" cy="88" r="6" fill="#2C3E50"/>
          <circle cx="128" cy="88" r="6" fill="#2C3E50"/>
          <circle cx="100" cy="105" r="8" fill="#2C3E50"/>
          <path d="M 100 105 L 100 120" stroke="#2C3E50" strokeWidth="3"/>
          <ellipse cx="100" cy="135" rx="15" ry="8" fill="none" stroke="#2C3E50" strokeWidth="3"/>
        </svg>
      ),
      5: ( // Tranquilo
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <circle cx="100" cy="100" r="90" fill="#FFA726"/>
          <circle cx="100" cy="100" r="75" fill="#FFB74D"/>
          <path d="M 70 50 Q 65 35 50 30 L 45 25 Q 40 35 45 45 Q 55 50 70 50" fill="#FFA726"/>
          <path d="M 130 50 Q 135 35 150 30 L 155 25 Q 160 35 155 45 Q 145 50 130 50" fill="#FFA726"/>
          <ellipse cx="60" cy="55" rx="35" ry="40" fill="#FFEAA7"/>
          <ellipse cx="140" cy="55" rx="35" ry="40" fill="#FFEAA7"/>
          <path d="M 65 82 Q 75 78 85 82" stroke="#2C3E50" strokeWidth="3" fill="none"/>
          <path d="M 115 82 Q 125 78 135 82" stroke="#2C3E50" strokeWidth="3" fill="none"/>
          <path d="M 70 90 Q 75 87 80 90" stroke="#2C3E50" strokeWidth="2" fill="none"/>
          <path d="M 120 90 Q 125 87 130 90" stroke="#2C3E50" strokeWidth="2" fill="none"/>
          <circle cx="100" cy="105" r="8" fill="#2C3E50"/>
          <path d="M 100 105 L 100 120" stroke="#2C3E50" strokeWidth="3"/>
          <path d="M 80 132 Q 100 138 120 132" stroke="#2C3E50" strokeWidth="3" fill="none"/>
        </svg>
      )
    };

    return faces[emotion] || faces[1];
  };

  const NalaReaction = ({ emotion }) => {
    const messages = {
      'happy': '¡Me encanta verte feliz! 🌟',
      'sad': 'Estoy aquí para ti... 💙',
      'angry': 'Respira profundo conmigo... 🌊',
      'anxious': 'Vamos a calmarnos juntos 🌸',
      'calm': '¡Qué paz se siente! ✨'
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
        <div className="bg-white rounded-3xl p-8 max-w-sm mx-4 text-center shadow-2xl animate-scale-in">
          <div className="w-48 h-48 mx-auto mb-4">
            <NalaFace emotion={emotion.face} />
          </div>
          <p className="text-2xl font-bold text-gray-800 mb-2">
            {messages[emotion.id]}
          </p>
          <p className="text-gray-600">
            Registré tu emoción de hoy
          </p>
        </div>
      </div>
    );
  };

  const StatisticsView = () => {
    const emotionCounts = emotionHistory.reduce((acc, entry) => {
      const emotionId = entry.emotion.id;
      acc[emotionId] = (acc[emotionId] || 0) + 1;
      return acc;
    }, {});

    const total = emotionHistory.length;
    const lastWeek = emotionHistory.slice(-7);

    // Calendar logic
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const monthStart = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    const monthEnd = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
    const startDate = new Date(monthStart);
    startDate.setDate(startDate.getDate() - startDate.getDay());
    const endDate = new Date(monthEnd);
    endDate.setDate(endDate.getDate() + (6 - endDate.getDay()));

    const calendarDays = [];
    let day = new Date(startDate);
    while (day <= endDate) {
      calendarDays.push(new Date(day));
      day.setDate(day.getDate() + 1);
    }

    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 p-6">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setCurrentView('home')}
            className="mb-6 text-blue-600 font-semibold flex items-center gap-2"
          >
            ← Volver
          </button>

          {/* Calendar */}
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                ←
              </button>
              <h2 className="text-2xl font-bold text-gray-800">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </h2>
              <button
                onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                →
              </button>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
                <div key={day} className="text-center font-bold text-gray-600 text-sm">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((day, idx) => {
                const emotion = getEmotionForDate(day);
                const isCurrentMonth = day.getMonth() === currentMonth.getMonth();
                const isToday = day.toDateString() === new Date().toDateString();
                
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedDate(day);
                      setCurrentView('emotions');
                    }}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center transition-all ${
                      !isCurrentMonth ? 'opacity-30' : ''
                    } ${isToday ? 'ring-2 ring-blue-500' : ''} ${
                      emotion ? 'hover:scale-110' : 'hover:bg-gray-100'
                    }`}
                    style={{
                      backgroundColor: emotion ? emotion.color + '40' : 'transparent'
                    }}
                  >
                    <span className={`text-sm ${isToday ? 'font-bold' : ''}`}>
                      {day.getDate()}
                    </span>
                    {emotion && (
                      <span className="text-xs">
                        {emotion.id === 'happy' ? '😊' :
                         emotion.id === 'sad' ? '😢' :
                         emotion.id === 'angry' ? '😠' :
                         emotion.id === 'anxious' ? '😰' : '😌'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <BarChart3 className="text-purple-600" />
              Tus Estadísticas
            </h2>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-gray-700">
                Total de registros: {total}
              </h3>
              
              {emotions.map(emotion => {
                const count = emotionCounts[emotion.id] || 0;
                const percentage = total > 0 ? (count / total * 100).toFixed(1) : 0;
                
                return (
                  <div key={emotion.id} className="mb-4">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700">{emotion.name}</span>
                      <span className="text-gray-600">{count} días ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="h-3 rounded-full transition-all duration-500"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: emotion.color
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const GamesView = () => {
    const [activeGame, setActiveGame] = useState(null);
    const [breathingPhase, setBreathingPhase] = useState('inhale');
    const [breathCount, setBreathCount] = useState(0);
    const [gratitudeItems, setGratitudeItems] = useState(['', '', '']);
    const [meditationTimer, setMeditationTimer] = useState(0);
    const [isTimerRunning, setIsTimerRunning] = useState(false);

    useEffect(() => {
      let interval;
      if (activeGame === 'breathing') {
        interval = setInterval(() => {
          setBreathingPhase(prev => {
            if (prev === 'inhale') return 'hold';
            if (prev === 'hold') return 'exhale';
            setBreathCount(c => c + 1);
            return 'inhale';
          });
        }, 4000);
      }
      return () => clearInterval(interval);
    }, [activeGame]);

    useEffect(() => {
      let interval;
      if (isTimerRunning && activeGame === 'meditation') {
        interval = setInterval(() => {
          setMeditationTimer(t => t + 1);
        }, 1000);
      }
      return () => clearInterval(interval);
    }, [isTimerRunning, activeGame]);

    const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (activeGame === 'breathing') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-300 to-teal-300 p-6 flex items-center justify-center">
          <div className="max-w-md w-full">
            <button
              onClick={() => { setActiveGame(null); setBreathCount(0); }}
              className="mb-6 text-white font-semibold flex items-center gap-2"
            >
              ← Volver
            </button>
            
            <div className="bg-white bg-opacity-90 rounded-3xl p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-8">Respiración Profunda</h2>
              
              <div className="relative w-64 h-64 mx-auto mb-8">
                <div 
                  className={`absolute inset-0 rounded-full transition-all duration-4000 ${
                    breathingPhase === 'inhale' ? 'scale-100 bg-blue-400' :
                    breathingPhase === 'hold' ? 'scale-100 bg-purple-400' :
                    'scale-75 bg-green-400'
                  }`}
                  style={{ transitionDuration: '4000ms' }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-3xl font-bold z-10">
                    {breathingPhase === 'inhale' ? 'Inhala' :
                     breathingPhase === 'hold' ? 'Sostén' : 'Exhala'}
                  </span>
                </div>
              </div>

              <p className="text-xl font-semibold text-gray-700 mb-4">
                Ciclos completados: {breathCount}
              </p>
              <p className="text-gray-600">
                Sigue el círculo y respira profundamente
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (activeGame === 'meditation') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-orange-300 p-6 flex items-center justify-center">
          <div className="max-w-md w-full">
            <button
              onClick={() => { setActiveGame(null); setIsTimerRunning(false); setMeditationTimer(0); }}
              className="mb-6 text-white font-semibold flex items-center gap-2"
            >
              ← Volver
            </button>
            
            <div className="bg-white bg-opacity-90 rounded-3xl p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Meditación Guiada</h2>
              
              <div className="w-48 h-48 mx-auto mb-6">
                <NalaFace emotion={5} />
              </div>

              <div className="text-5xl font-bold text-purple-600 mb-6">
                {formatTime(meditationTimer)}
              </div>

              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className={`w-full py-4 rounded-2xl font-bold text-white text-xl mb-4 ${
                  isTimerRunning 
                    ? 'bg-red-500 hover:bg-red-600' 
                    : 'bg-green-500 hover:bg-green-600'
                }`}
              >
                {isTimerRunning ? 'Pausar' : 'Comenzar'}
              </button>

              <div className="text-left bg-purple-50 rounded-2xl p-4">
                <p className="text-gray-700 mb-2">💜 Cierra los ojos suavemente</p>
                <p className="text-gray-700 mb-2">🌸 Respira naturalmente</p>
                <p className="text-gray-700 mb-2">🧘 Observa tus pensamientos sin juzgar</p>
                <p className="text-gray-700">✨ Permite que tu mente descanse</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeGame === 'gratitude') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-orange-200 to-pink-300 p-6">
          <div className="max-w-md mx-auto">
            <button
              onClick={() => setActiveGame(null)}
              className="mb-6 text-white font-semibold flex items-center gap-2"
            >
              ← Volver
            </button>
            
            <div className="bg-white rounded-3xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Diario de Gratitud</h2>
              <p className="text-gray-600 mb-6">Escribe 3 cosas por las que estés agradecido hoy:</p>
              
              {gratitudeItems.map((item, index) => (
                <div key={index} className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">
                    {index + 1}. Me siento agradecido por...
                  </label>
                  <textarea
                    value={item}
                    onChange={(e) => {
                      const newItems = [...gratitudeItems];
                      newItems[index] = e.target.value;
                      setGratitudeItems(newItems);
                    }}
                    className="w-full p-4 border-2 border-orange-200 rounded-xl focus:border-orange-400 focus:outline-none resize-none"
                    rows="2"
                    placeholder="Escribe algo que aprecias..."
                  />
                </div>
              ))}

              <button
                onClick={() => {
                  alert('¡Gracias por compartir! 💛 Nala está orgullosa de ti.');
                  setGratitudeItems(['', '', '']);
                }}
                className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold py-4 rounded-2xl hover:shadow-lg transition-all"
              >
                Guardar en mi corazón 💛
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (activeGame === 'music') {
      const sounds = [
        { name: 'Lluvia', emoji: '🌧️', color: 'blue' },
        { name: 'Olas del mar', emoji: '🌊', color: 'cyan' },
        { name: 'Bosque', emoji: '🌲', color: 'green' },
        { name: 'Pájaros', emoji: '🐦', color: 'yellow' }
      ];

      return (
        <div className="min-h-screen bg-gradient-to-br from-green-300 via-blue-200 to-purple-300 p-6">
          <div className="max-w-md mx-auto">
            <button
              onClick={() => setActiveGame(null)}
              className="mb-6 text-white font-semibold flex items-center gap-2"
            >
              ← Volver
            </button>
            
            <div className="bg-white rounded-3xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Sonidos Relajantes</h2>
              
              <div className="grid grid-cols-2 gap-4">
                {sounds.map(sound => (
                  <button
                    key={sound.name}
                    className={`p-6 rounded-2xl bg-gradient-to-br from-${sound.color}-300 to-${sound.color}-400 hover:scale-105 transition-all shadow-lg`}
                  >
                    <div className="text-5xl mb-3">{sound.emoji}</div>
                    <p className="font-bold text-white">{sound.name}</p>
                  </button>
                ))}
              </div>

              <div className="mt-6 bg-blue-50 rounded-2xl p-4 text-center">
                <p className="text-gray-700">🎵 Cierra los ojos y déjate llevar</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-green-100 p-6">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setCurrentView('home')}
            className="mb-6 text-purple-600 font-semibold flex items-center gap-2"
          >
            ← Volver
          </button>

          <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Ejercicios de Bienestar
            </h2>

            <div className="grid gap-4">
              {games.map(game => (
                <button
                  key={game.id}
                  onClick={() => setActiveGame(game.id)}
                  className="bg-gradient-to-r from-purple-400 to-blue-400 text-white p-6 rounded-2xl text-left hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-5xl">{game.icon}</span>
                    <div>
                      <h3 className="text-xl font-bold mb-1">{game.name}</h3>
                      <p className="text-purple-100">{game.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (currentView === 'emotions') {
    const dateToRegister = selectedDate;
    const emotionForDate = getEmotionForDate(dateToRegister);
    const isToday = dateToRegister.toDateString() === new Date().toDateString();
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-6">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setCurrentView('home')}
            className="mb-6 text-blue-600 font-semibold flex items-center gap-2"
          >
            ← Volver
          </button>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">
              ¿Cómo te sientes {isToday ? 'hoy' : 'ese día'}?
            </h2>
            <p className="text-center text-gray-600 mb-2">
              {dateToRegister.toLocaleDateString('es-ES', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
            <p className="text-center text-gray-500 text-sm mb-8">
              {emotionForDate ? 'Ya registraste tu emoción este día' : 'Selecciona tu emoción'}
            </p>

            <div className="grid grid-cols-2 gap-4">
              {emotions.map(emotion => (
                <button
                  key={emotion.id}
                  onClick={() => handleEmotionSelect(emotion.id, dateToRegister)}
                  className={`p-6 rounded-2xl transition-all duration-300 ${
                    emotionForDate?.id === emotion.id
                      ? 'ring-4 ring-offset-2 scale-105'
                      : 'hover:scale-105 hover:shadow-lg'
                  }`}
                  style={{
                    backgroundColor: emotion.color,
                    ringColor: emotion.color
                  }}
                >
                  <div className="w-20 h-20 mx-auto mb-3">
                    <NalaFace emotion={emotion.face} />
                  </div>
                  <p className="text-center font-bold text-gray-800">
                    {emotion.name}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'stats') {
    return <StatisticsView />;
  }

  if (currentView === 'games') {
    return <GamesView />;
  }

  if (currentView === 'sos') {
    return <SOSView />;
  }

  if (currentView === 'chat') {
    const handleSendMessage = async () => {
      if (!chatInput.trim() || isThinking) return;

      const userMessage = chatInput.trim();
      setChatMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
      setChatInput('');
      setIsThinking(true);

      try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 1000,
            system: `Eres Nala, una perrita labrador dorada muy cariñosa y empática que ayuda a las personas con su salud mental y emocional. Tu propósito es:
            
- Ser un apoyo emocional constante
- Dar consejos motivacionales y positivos
- Escuchar sin juzgar
- Ofrecer frases inspiradoras
- Ayudar a las personas a ver el lado positivo
- Ser cálida, amorosa y comprensiva
- Usar emojis ocasionalmente (🐾💙✨🌟)

Mantén tus respuestas concisas (2-3 párrafos máximo), empáticas y útiles. Habla en español de forma natural y cercana.`,
            messages: [
              ...chatMessages.slice(1).map(msg => ({
                role: msg.sender === 'user' ? 'user' : 'assistant',
                content: msg.text
              })),
              { role: 'user', content: userMessage }
            ]
          })
        });

        const data = await response.json();
        const nalaResponse = data.content.find(item => item.type === 'text')?.text || 
                            'Lo siento, tuve un pequeño problema. ¿Podrías repetir eso? 🐾';

        setChatMessages(prev => [...prev, { sender: 'nala', text: nalaResponse }]);
      } catch (error) {
        setChatMessages(prev => [...prev, { 
          sender: 'nala', 
          text: 'Ups, parece que tengo problemas de conexión. Pero estoy aquí para ti 💙'
        }]);
      } finally {
        setIsThinking(false);
      }
    };
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 flex flex-col">
        <div className="p-4 bg-white shadow-lg">
          <button
            onClick={() => setCurrentView('home')}
            className="text-purple-600 font-semibold flex items-center gap-2 mb-2"
          >
            ← Volver
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12">
              <NalaFace emotion={1} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">Chat con Nala 🐾</h2>
              <p className="text-sm text-gray-600">Siempre aquí para escucharte</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] p-4 rounded-2xl ${
                  msg.sender === 'user'
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : 'bg-white shadow-md rounded-bl-none'
                }`}
              >
                <p className={msg.sender === 'user' ? 'text-white' : 'text-gray-800'}>
                  {msg.text}
                </p>
              </div>
            </div>
          ))}
          
          {isThinking && (
            <div className="flex justify-start">
              <div className="bg-white shadow-md p-4 rounded-2xl rounded-bl-none">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t">
          <div className="flex gap-2 max-w-2xl mx-auto">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Escribe tu mensaje..."
              className="flex-1 p-4 border-2 border-purple-200 rounded-2xl focus:border-purple-400 focus:outline-none"
              disabled={isThinking}
            />
            <button
              onClick={handleSendMessage}
              disabled={isThinking || !chatInput.trim()}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-4 rounded-2xl font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Enviar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const SOSView = () => {
    const [sosStep, setSosStep] = useState('breathing');
    const [breathCount, setBreathCount] = useState(0);
    const [breathPhase, setBreathPhase] = useState('inhale');

    useEffect(() => {
      if (sosStep === 'breathing') {
        const interval = setInterval(() => {
          setBreathPhase(prev => {
            if (prev === 'inhale') return 'hold';
            if (prev === 'hold') return 'exhale';
            setBreathCount(c => c + 1);
            return 'inhale';
          });
        }, 4000);
        return () => clearInterval(interval);
      }
    }, [sosStep]);

    return (
      <div className="min-h-screen bg-gradient-to-br from-red-300 via-orange-300 to-pink-300 p-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setCurrentView('home')}
            className="mb-6 text-white font-semibold flex items-center gap-2"
          >
            ← Volver
          </button>

          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-32 h-32 mx-auto mb-4">
                <NalaFace emotion={5} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Estoy aquí contigo
              </h2>
              <p className="text-gray-600">
                Vamos a calmarnos juntos, paso a paso
              </p>
            </div>

            {sosStep === 'breathing' && (
              <div>
                <div className="relative w-64 h-64 mx-auto mb-8">
                  <div 
                    className={`absolute inset-0 rounded-full transition-all ${
                      breathPhase === 'inhale' ? 'scale-100 bg-blue-400' :
                      breathPhase === 'hold' ? 'scale-100 bg-purple-400' :
                      'scale-75 bg-green-400'
                    }`}
                    style={{ transitionDuration: '4000ms' }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-3xl font-bold z-10">
                      {breathPhase === 'inhale' ? 'Inhala' :
                       breathPhase === 'hold' ? 'Sostén' : 'Exhala'}
                    </span>
                  </div>
                </div>

                <p className="text-center text-xl font-semibold text-gray-700 mb-6">
                  Respiraciones: {breathCount}/5
                </p>

                {breathCount >= 5 && (
                  <button
                    onClick={() => setSosStep('affirmations')}
                    className="w-full bg-gradient-to-r from-green-400 to-blue-400 text-white font-bold py-4 rounded-2xl"
                  >
                    Continuar →
                  </button>
                )}
              </div>
            )}

            {sosStep === 'affirmations' && (
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  Repite conmigo:
                </h3>
                <div className="space-y-4 mb-6">
                  {[
                    'Estoy a salvo en este momento',
                    'Puedo superar esto',
                    'Soy más fuerte de lo que creo',
                    'Esto también pasará'
                  ].map((affirmation, idx) => (
                    <div key={idx} className="bg-gradient-to-r from-pink-100 to-purple-100 p-4 rounded-xl">
                      <p className="text-gray-800 font-medium text-center">
                        "{affirmation}"
                      </p>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setSosStep('grounding')}
                  className="w-full bg-gradient-to-r from-green-400 to-blue-400 text-white font-bold py-4 rounded-2xl"
                >
                  Continuar →
                </button>
              </div>
            )}

            {sosStep === 'grounding' && (
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  Ejercicio de los 5 sentidos
                </h3>
                <p className="text-gray-600 mb-6 text-center">
                  Conéctate con el presente identificando:
                </p>
                <div className="space-y-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-xl">
                    <p className="font-bold text-blue-700">👁️ 5 cosas que puedes VER</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-xl">
                    <p className="font-bold text-purple-700">✋ 4 cosas que puedes TOCAR</p>
                  </div>
                  <div className="bg-pink-50 p-4 rounded-xl">
                    <p className="font-bold text-pink-700">👂 3 sonidos que puedes OÍR</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-xl">
                    <p className="font-bold text-green-700">👃 2 cosas que puedes OLER</p>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-xl">
                    <p className="font-bold text-yellow-700">👅 1 cosa que puedes SABOREAR</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSosStep('breathing');
                    setBreathCount(0);
                    setCurrentView('home');
                  }}
                  className="w-full bg-gradient-to-r from-green-400 to-blue-400 text-white font-bold py-4 rounded-2xl"
                >
                  Me siento mejor ✨
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const ChatView = () => {
    const handleSendMessage = async () => {
      if (!chatInput.trim() || isThinking) return;

      const userMessage = chatInput.trim();
      setChatMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
      setChatInput('');
      setIsThinking(true);

      try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 1000,
            system: `Eres Nala, una perrita labrador dorada muy cariñosa y empática que ayuda a las personas con su salud mental y emocional. Tu propósito es:
            
- Ser un apoyo emocional constante
- Dar consejos motivacionales y positivos
- Escuchar sin juzgar
- Ofrecer frases inspiradoras
- Ayudar a las personas a ver el lado positivo
- Ser cálida, amorosa y comprensiva
- Usar emojis ocasionalmente (🐾💙✨🌟)

Mantén tus respuestas concisas (2-3 párrafos máximo), empáticas y útiles. Habla en español de forma natural y cercana.`,
            messages: [
              ...chatMessages.slice(1).map(msg => ({
                role: msg.sender === 'user' ? 'user' : 'assistant',
                content: msg.text
              })),
              { role: 'user', content: userMessage }
            ]
          })
        });

        const data = await response.json();
        const nalaResponse = data.content.find(item => item.type === 'text')?.text || 
                            'Lo siento, tuve un pequeño problema. ¿Podrías repetir eso? 🐾';

        setChatMessages(prev => [...prev, { sender: 'nala', text: nalaResponse }]);
      } catch (error) {
        setChatMessages(prev => [...prev, { 
          sender: 'nala', 
          text: 'Ups, parece que tengo problemas de conexión. Pero estoy aquí para ti 💙'
        }]);
      } finally {
        setIsThinking(false);
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 flex flex-col">
        <div className="p-4 bg-white shadow-lg">
          <button
            onClick={() => setCurrentView('home')}
            className="text-purple-600 font-semibold flex items-center gap-2 mb-2"
          >
            ← Volver
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12">
              <NalaFace emotion={1} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">Chat con Nala 🐾</h2>
              <p className="text-sm text-gray-600">Siempre aquí para escucharte</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] p-4 rounded-2xl ${
                  msg.sender === 'user'
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : 'bg-white shadow-md rounded-bl-none'
                }`}
              >
                <p className={msg.sender === 'user' ? 'text-white' : 'text-gray-800'}>
                  {msg.text}
                </p>
              </div>
            </div>
          ))}
          
          {isThinking && (
            <div className="flex justify-start">
              <div className="bg-white shadow-md p-4 rounded-2xl rounded-bl-none">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t">
          <div className="flex gap-2 max-w-2xl mx-auto">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Escribe tu mensaje..."
              className="flex-1 p-4 border-2 border-purple-200 rounded-2xl focus:border-purple-400 focus:outline-none"
              disabled={isThinking}
            />
            <button
              onClick={handleSendMessage}
              disabled={isThinking || !chatInput.trim()}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-4 rounded-2xl font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Enviar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-300 to-blue-200 relative overflow-hidden">
      {showNalaReaction && todayEmotion && (
        <NalaReaction emotion={todayEmotion} />
      )}

      <div className="absolute top-0 left-0 w-full h-32 opacity-30">
        <svg viewBox="0 0 400 100" className="w-full h-full">
          <path d="M0,50 Q50,20 100,50 T200,50 T300,50 T400,50" fill="white" opacity="0.3"/>
        </svg>
      </div>

      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1200 200" className="w-full">
          <path d="M0,100 Q150,80 300,100 T600,100 T900,100 T1200,100 L1200,200 L0,200 Z" fill="white"/>
          <path d="M0,120 Q200,100 400,120 T800,120 T1200,120 L1200,200 L0,200 Z" fill="white" opacity="0.7"/>
        </svg>
      </div>

      <div className="relative z-10 pt-12 px-6 pb-32">
        <h1 className="text-5xl font-bold text-white text-center mb-2 drop-shadow-lg">
          Nala AI
        </h1>
        <p className="text-center text-blue-800 font-semibold mb-12">
          Hola, ¿cómo te sientes hoy?
        </p>

        <div className="max-w-sm mx-auto mb-12">
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <div className="w-48 h-48 mx-auto mb-6">
              <NalaFace emotion={todayEmotion?.face || 1} />
            </div>
            
            {todayEmotion && (
              <div
                className="text-center p-4 rounded-2xl mb-4"
                style={{ backgroundColor: todayEmotion.color + '40' }}
              >
                <p className="font-bold text-gray-800">
                  Hoy te sientes: {todayEmotion.name}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="max-w-md mx-auto grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => setCurrentView('emotions')}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Heart className="w-12 h-12 mx-auto mb-3 text-pink-500" />
            <p className="text-center font-bold text-gray-800">
              {todayEmotion ? 'Ver mi emoción' : 'Registra tu emoción'}
            </p>
          </button>

          <button
            onClick={() => setCurrentView('stats')}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <TrendingUp className="w-12 h-12 mx-auto mb-3 text-purple-500" />
            <p className="text-center font-bold text-gray-800">
              Bitácora
            </p>
          </button>

          <button
            onClick={() => setCurrentView('games')}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Play className="w-12 h-12 mx-auto mb-3 text-green-500" />
            <p className="text-center font-bold text-gray-800">
              Ejercicios
            </p>
          </button>

          <button
            onClick={() => setCurrentView('sos')}
            className="bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <MessageCircle className="w-12 h-12 mx-auto mb-3 text-white" />
            <p className="text-center font-bold text-white">
              SOS
            </p>
          </button>
        </div>

        <button
          onClick={() => setCurrentView('chat')}
          className="w-full max-w-md mx-auto block bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          <MessageCircle className="w-12 h-12 mx-auto mb-3 text-blue-500" />
          <p className="text-center font-bold text-gray-800">
            Chat con Nala
          </p>
        </button>
      </div>


    </div>
  );
};

export default NalaEmotionApp;
