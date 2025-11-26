import React, { useState } from 'react';
import {
  Shield, MessageCircle, Users, Phone, Eye, EyeOff, AlertCircle, Heart,
  UserCheck, Calendar, DollarSign, Award, MapPin, Send, X, Search, Home, User
} from 'lucide-react';

const HerVoice = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('home');
  const [showAuth, setShowAuth] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [userType, setUserType] = useState('user');
  const [showPassword, setShowPassword] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', password: '', confirmPassword: '', location: ''
  });

  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Hello, I am HerVoice AI. You are safe here. How can I help you today? 💜' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const professionals = [
    {
      id: 1,
      name: 'Dr. Sarah Mwangi',
      specialty: 'Clinical Psychologist',
      experience: '12 years',
      rating: 4.9, reviews: 156,
      availability: 'Available Now',
      fee: 'KSh 3,000/session',
      location: 'Nairobi, Kenya',
      languages: ['English', 'Swahili'],
      bio: 'Specialized in trauma recovery and compassionate care.',
      image: '👩‍⚕️'
    },
    {
      id: 2,
      name: 'Advocate Jane Kamau',
      specialty: 'Legal Advocate',
      experience: '8 years',
      rating: 4.8, reviews: 98,
      fee: 'KSh 5,000/consultation',
      location: 'Nairobi, Kenya',
      languages: ['English', Swahili'],
      bio: 'Domestic rights support and legal protection guidance.',
      image: '⚖️'
    }
  ];

  // Strength Visual
  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'password') setPasswordStrength(checkPasswordStrength(value));
  };

  // Chat Engine (Safety first)
  const getBotResponse = (msg) => {
    const text = msg.toLowerCase();

    if (text.includes('danger') || text.includes('help') || text.includes('emergency')) {
      setShowEmergency(true);
      return '🚨 Emergency detected. You matter. Help is available — tap EMERGENCY below.';
    }

    return 'Thank you for sharing. 💜 I’m here with you. You can ask about support, legal rights or finding a helper.';
  };

  const handleChatSend = () => {
    if (!chatInput.trim()) return;
    setChatMessages([...chatMessages, { sender: 'user', text: chatInput }]);

    setTimeout(() => {
      setChatMessages(m => [...m, { sender: 'bot', text: getBotResponse(chatInput) }]);
    }, 800);

    setChatInput('');
  };

  /********************
   AUTH MODAL
  ********************/
  const AuthModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-xl rounded-3xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-purple-600">
            {isSignUp ? "Create Account" : "Welcome Back"}
          </h2>
          <button onClick={() => setShowAuth(false)}><X /></button>
        </div>

        <div className="space-y-4">
          {isSignUp && (
            <>
              <input name="fullName" value={formData.fullName} onChange={handleInputChange}
                className="w-full border px-3 py-2 rounded-lg" placeholder="Full Name" />
              <input name="phone" value={formData.phone} onChange={handleInputChange}
                className="w-full border px-3 py-2 rounded-lg" placeholder="Phone" />
            </>
          )}

          <input name="email" value={formData.email} onChange={handleInputChange}
            className="w-full border px-3 py-2 rounded-lg" placeholder="Email" />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password" value={formData.password} onChange={handleInputChange}
              className="w-full border px-3 py-2 rounded-lg pr-12" placeholder="Password"
            />
            <button className="absolute right-3 top-2" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>

          <button
            onClick={() => { setIsLoggedIn(true); setShowAuth(false); }}
            className="w-full bg-purple-600 text-white py-3 rounded-xl"
          >
            {isSignUp ? "Create Account" : "Sign In"}
          </button>

          <p className="text-center">
            {isSignUp ? "Have an account?" : "New here?"}
            <button className="text-purple-600 pl-2" onClick={() => setIsSignUp(!isSignUp)}>
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );


  /********************
   CHAT UI
  ********************/
  const ChatView = () => (
    <div className="bg-white rounded-3xl shadow-lg p-4 h-[600px] flex flex-col">
      <div className="font-bold text-lg text-purple-700">HerVoice AI Support</div>

      <div className="flex-1 overflow-y-auto my-3 space-y-3">
        {chatMessages.map((m, i) => (
          <div key={i} className={`flex ${m.sender === 'user' ? "justify-end" : "justify-start"}`}>
            <p className={`px-4 py-2 rounded-xl max-w-[75%] ${m.sender === 'user' ? "bg-purple-600 text-white" : "bg-gray-100"}`}>
              {m.text}
            </p>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 border px-3 py-2 rounded-xl"
          placeholder="Type here..."
          value={chatInput}
          onChange={(e)=>setChatInput(e.target.value)}
          onKeyDown={(e)=> e.key==="Enter" && handleChatSend()}
        />
        <button className="bg-purple-600 text-white px-4 rounded-xl" onClick={handleChatSend}>
          <Send size={18} />
        </button>
      </div>
    </div>
  );


  /********************
   MAIN APP RENDER
  ********************/
  return (
    <div className="min-h-screen bg-purple-100 p-5">
      {showAuth && <AuthModal />}

      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-purple-700">HerVoice</h1>
        {!isLoggedIn && (
          <button className="bg-purple-600 text-white px-4 py-2 rounded-xl"
            onClick={()=>setShowAuth(true)}>Sign In</button>
        )}
      </header>

      {!isLoggedIn ? (
        <div className="text-center">
          <button
            onClick={() => setShowAuth(true)}
            className="bg-purple-600 text-white px-8 py-4 text-lg rounded-full"
          >Get Started</button>
        </div>
      ) : (
        <>
          {/* Top Tabs */}
          <div className="flex gap-3 mb-6">
            <button onClick={()=>setCurrentView("home")}
              className={`px-4 py-2 rounded-full font-semibold ${currentView==="home"?"bg-purple-600 text-white":"bg-white"}`}>
              Home
            </button>
            <button onClick={()=>setCurrentView("chat")}
              className={`px-4 py-2 rounded-full font-semibold ${currentView==="chat"?"bg-purple-600 text-white":"bg-white"}`}>
              AI Support
            </button>
            <button onClick={()=>setCurrentView("professionals")}
              className={`px-4 py-2 rounded-full font-semibold ${currentView==="professionals"?"bg-purple-600 text-white":"bg-white"}`}>
              Professionals
            </button>
          </div>

          {/* View Renderer */}
          {currentView === 'home' && <ChatView />}
          {currentView === 'chat' && <ChatView />}
          {currentView === 'professionals' && (
            <p className="p-4 bg-white rounded-xl">Coming soon… 🕊</p>
          )}
        </>
      )}

      {showEmergency && (
        <div className="fixed bottom-0 left-0 w-full bg-red-600 text-white text-center py-2 font-bold">
          EMERGENCY LINE — 999
        </div>
      )}
    </div>
  );
};

export default HerVoice;
