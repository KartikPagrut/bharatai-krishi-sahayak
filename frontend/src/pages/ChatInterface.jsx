import { useState, useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import axios from '../services/axios'

const ChatInterface = () => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [language, setLanguage] = useState('en-IN')
  const messagesEndRef = useRef(null)
  const recognitionRef = useRef(null)
  const { user } = useSelector((state) => state.auth)

  const languages = [
    { code: 'en-IN', name: 'English', flag: '🇬🇧' },
    { code: 'hi-IN', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'mr-IN', name: 'मराठी', flag: '🇮🇳' },
    { code: 'ta-IN', name: 'தமிழ்', flag: '🇮🇳' },
    { code: 'te-IN', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'kn-IN', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
    { code: 'gu-IN', name: 'ગુજરાતી', flag: '🇮🇳' },
    { code: 'pa-IN', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
    { code: 'bn-IN', name: 'বাংলা', flag: '🇮🇳' },
    { code: 'ml-IN', name: 'മലയാളം', flag: '🇮🇳' },
  ]

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Initialize Speech Recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = language

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setInput(transcript)
        setIsListening(false)
      }

      recognitionRef.current.onerror = () => {
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }
  }, [language])

  // Text to Speech
  const speak = (text) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel()
      
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = language
      utterance.rate = 0.9
      utterance.pitch = 1.0
      utterance.volume = 1.0
      
      // Get available voices and select appropriate one
      const voices = window.speechSynthesis.getVoices()
      const selectedVoice = voices.find(voice => voice.lang === language) || 
                           voices.find(voice => voice.lang.startsWith(language.split('-')[0]))
      
      if (selectedVoice) {
        utterance.voice = selectedVoice
      }
      
      window.speechSynthesis.speak(utterance)
    }
  }

  // Handle Voice Input
  const handleVoiceInput = () => {
    if (recognitionRef.current) {
      if (isListening) {
        recognitionRef.current.stop()
        setIsListening(false)
      } else {
        recognitionRef.current.start()
        setIsListening(true)
      }
    }
  }

  // Send Message
  const handleSend = async () => {
    if (!input.trim() || isSending) return

    const userMessage = { text: input, sender: 'user', timestamp: new Date() }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsSending(true)

    try {
      const response = await axios.post('/chat', { message: input })
      const aiMessage = {
        text: response.data.reply,
        sender: 'ai',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
      speak(response.data.reply)
    } catch (error) {
      const errorMessage = {
        text: 'Sorry, I could not process your request. Please try again.',
        sender: 'ai',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsSending(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-green-50 to-green-100">
      {/* Navbar */}
      <nav className="bg-green-700 text-white shadow-lg px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">🌾</span>
            <div>
              <h1 className="text-xl md:text-2xl font-bold">BharatAI Krishi Sahayak+</h1>
              <p className="text-xs md:text-sm text-green-100">AI Farming Assistant</p>
            </div>
          </div>
        </div>
        
        {/* Language Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-sm font-semibold text-green-100">🗣️ Voice Language:</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.name}
              </option>
            ))}
          </select>
        </div>
      </nav>

      {/* User Badge & Language Info */}
      <div className="px-4 mt-4 space-y-2">
        {user && (
          <div className="bg-white rounded-full px-4 py-2 shadow-md inline-block">
            <p className="text-sm text-green-800 font-semibold">
              👤 {user.name} | {user.state || 'India'}
            </p>
          </div>
        )}
        <div className="bg-yellow-100 rounded-xl px-4 py-2 shadow-md border-2 border-yellow-300">
          <p className="text-xs text-gray-700">
            💡 <span className="font-semibold">Tip:</span> Use the mic button to speak in {languages.find(l => l.code === language)?.name || 'your language'}. AI will respond in the same language!
          </p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-20">
            <p className="text-xl mb-2">👋</p>
            <p className="text-lg">Start a conversation!</p>
            <p className="text-sm">Ask about crops, schemes, or weather</p>
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
          >
            <div
              className={`max-w-xs md:max-w-md lg:max-w-lg px-6 py-4 rounded-xl shadow-md ${
                msg.sender === 'user'
                  ? 'bg-green-700 text-white'
                  : 'bg-white text-gray-800'
              }`}
            >
              <p className="text-base md:text-lg leading-relaxed">{msg.text}</p>
              <p className="text-xs mt-2 opacity-70">
                {new Date(msg.timestamp).toLocaleTimeString('en-IN', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        ))}

        {isSending && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-white px-6 py-4 rounded-xl shadow-md">
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-green-600 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-green-600 rounded-full animate-bounce delay-100"></div>
                <div className="w-3 h-3 bg-green-600 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Section */}
      <div className="bg-white border-t border-gray-200 px-4 py-4 shadow-lg">
        <div className="flex items-center space-x-3 max-w-4xl mx-auto">
          {/* Voice Button */}
          <button
            onClick={handleVoiceInput}
            className={`${
              isListening
                ? 'bg-red-500 animate-pulse'
                : 'bg-yellow-500 hover:bg-yellow-600'
            } text-white p-4 rounded-xl shadow-lg transition-all transform hover:scale-105 flex-shrink-0`}
            aria-label="Voice input"
          >
            <span className="text-2xl">🎤</span>
          </button>

          {/* Text Input */}
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about crops, schemes, or weather..."
            className="flex-1 px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-200"
          />

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={!input.trim() || isSending}
            className={`${
              input.trim() && !isSending
                ? 'bg-green-700 hover:bg-green-800'
                : 'bg-gray-300 cursor-not-allowed'
            } text-white px-8 py-4 rounded-xl shadow-lg font-bold text-lg transition-all transform hover:scale-105 flex-shrink-0`}
          >
            Send
          </button>
        </div>

        {isListening && (
          <p className="text-center text-red-600 font-semibold mt-3 animate-pulse">
            🎤 Listening...
          </p>
        )}
      </div>
    </div>
  )
}

export default ChatInterface
