import React, { useState } from 'react';
import { Shield, MessageCircle, Users, Phone, Eye, EyeOff, AlertCircle, Heart, UserCheck, Calendar, DollarSign, Award, MapPin, Send, X, Search, Home, User } from 'lucide-react';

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
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    location: ''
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
      rating: 4.9,
      reviews: 156,
      availability: 'Available Now',
      fee: 'KSh 3,000/session',
      location: 'Nairobi, Kenya',
      languages: ['English', 'Swahili'],
      bio: 'Specialized in trauma recovery, PTSD, and abuse counseling. Safe space advocate.',
      image: '👩‍⚕️'
    },
    {
      id: 2,
      name: 'Advocate Jane Kamau',
      specialty: 'Legal Advocate',
      experience: '8 years',
      rating: 4.8,
      reviews: 98,
      availability: 'Next Available: Tomorrow',
      fee: 'KSh 5,000/consultation',
      location: 'Nairobi, Kenya',
      languages: ['English', 'Swahili', 'Kikuyu'],
      bio: 'Domestic violence legal expert. Free initial consultation for emergency cases.',
      image: '⚖️'
    },
    {
      id: 3,
      name: 'Counselor Mary Odhiambo',
      specialty: 'Family Therapist',
      experience: '15 years',
      rating: 5.0,
      reviews: 203,
      availability: 'Available Now',
      fee: 'KSh 2,500/session',
      location: 'Mombasa, Kenya',
      languages: ['English', 'Swahili', 'Luo'],
      bio: 'Helping women rebuild their lives. Confidential and compassionate care.',
      image: '💚'
    }
  ];

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;
    return strength;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'password') {
      setPasswordStrength(checkPasswordStrength(value));
    }
  };

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('danger') || message.includes('help now') || message.includes('emergency')) {
      setShowEmergency(true);
      return '🚨 THIS IS AN EMERGENCY. Police: 999 | Gender Violence Recovery Centre: 0800 720 020. Click EMERGENCY button below for instant assistance.';
    }
    
    if (message.includes('sexual') || message.includes('rape') || message.includes('assault')) {
      return 'I am so sorry. This is NOT your fault. 💜\n\nImmediate steps:\n1. Get to safety\n2. Preserve evidence\n3. Call Police: 999\n4. Visit Gender Violence Recovery Centre\n\nWould you like me to connect you with a trauma specialist?';
    }
    
    if (message.includes('husband') || message.includes('boyfriend') || message.includes('beating')) {
      return 'You deserve safety and respect. 💜\n\nSafety Plan:\n1. Identify safe spaces\n2. Keep documents ready\n3. Have emergency contact\n\nLegal options:\n• Restraining order\n• Police report\n• Seek shelter\n\nConnect with legal advocate?';
    }
    
    if (message.includes('father') || message.includes('family')) {
      return 'Family abuse is painful. You are not alone. 💜\n\nContact:\n• Childline Kenya: 116\n• School counselor\n• Trusted relatives\n\nConnect with family therapist?';
    }
    
    return 'I am here to listen and help. 💜\n\nAsk about:\n• Reporting abuse\n• Finding counselors\n• Legal rights\n• Safety planning\n\nYou are safe here.';
  };

  const handleChatSend = () => {
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, { sender: 'user', text: chatInput }]);
      setTimeout(() => {
        setChatMessages(prev => [...prev, { sender: 'bot', text: getBotResponse(chatInput) }]);
      }, 1000);
      setChatInput('');
    }
  };

  const AuthModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl my-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-purple-600">
              {isSignUp ? 'Create Safe Account' : 'Welcome Back'}
            </h2>
            <p className="text-gray-600 text-sm mt-1">Your privacy is protected with encryption</p>
          </div>
          <button onClick={() => setShowAuth(false)} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        
        {isSignUp && (
          <div className="mb-6">
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setUserType('user')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  userType === 'user' ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
                }`}
              >
                <User size={24} className="mx-auto mb-2 text-purple-600" />
                <p className="font-semibold text-gray-800">User</p>
              </button>
              <button
                onClick={() => setUserType('professional')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  userType === 'professional' ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
                }`}
              >
                <UserCheck size={24} className="mx-auto mb-2 text-purple-600" />
                <p className="font-semibold text-gray-800">Professional</p>
              </button>
            </div>
          </div>
        )}
        
        <div className="space-y-4">
          {isSignUp && (
            <>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Full Name"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Phone Number"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none"
              />
            </>
          )}

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Email Address"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none"
          />

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Password"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none pr-12"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          
          {isSignUp && formData.password && (
            <div className="mt-2">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 flex-1 rounded ${
                      i < passwordStrength ? passwordStrength <= 2 ? 'bg-red-500' : passwordStrength <= 3 ? 'bg-yellow-500' : 'bg-green-500' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Password strength: {passwordStrength <= 2 ? 'Weak' : passwordStrength <= 3 ? 'Medium' : 'Strong'}
              </p>
            </div>
          )}

          {isSignUp && (
            <>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm Password"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none"
              />
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="Location"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none"
              />
            </>
          )}
          
          <button
            onClick={() => {
              setIsLoggedIn(true);
              setShowAuth(false);
            }}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all"
          >
            {isSignUp ? 'Create Account' : 'Sign In'}
          </button>
          
          <p className="text-center text-gray-600">
            {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-purple-600 font-bold hover:underline"
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );

  const EmergencyModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle size={40} className="text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">🚨 EMERGENCY HELP</h2>
        </div>
        
        <div className="space-y-3">
          <button className="w-full bg-red-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2">
            <Phone size={20} />
            Call Police: 999
          </button>
          
          <div className="bg-purple-50 p-4 rounded-xl">
            <p className="text-sm font-semibold mb-2">24/7 Hotlines (Kenya):</p>
            <p className="text-sm">📞 Gender Violence: 0800 720 020</p>
            <p className="text-sm">📞 FIDA Kenya: 0800 720 553</p>
            <p className="text-sm">📞 Childline: 116</p>
          </div>
          
          <button
            onClick={() => setShowEmergency(false)}
            className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold"
          >
            Return
          </button>
        </div>
      </div>
    </div>
  );

  const HomeView = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 text-white shadow-xl">
        <h2 className="text-3xl font-bold mb-2">You Are Not Alone</h2>
        <p className="text-white/90 text-lg">Safe space for women to speak, heal, and empower</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => setShowEmergency(true)}
          className="bg-red-500 text-white p-6 rounded-2xl hover:bg-red-600 transition-all"
        >
          <AlertCircle size={40} className="mx-auto mb-3" />
          <p className="font-bold text-lg">EMERGENCY</p>
        </button>

        <button
          onClick={() => setCurrentView('chat')}
          className="bg-purple-500 text-white p-6 rounded-2xl hover:bg-purple-600 transition-all"
        >
          <MessageCircle size={40} className="mx-auto mb-3" />
          <p className="font-bold text-lg">Talk to AI</p>
        </button>

        <button
          onClick={() => setCurrentView('professionals')}
          className="bg-pink-500 text-white p-6 rounded-2xl hover:bg-pink-600 transition-all"
        >
          <Users size={40} className="mx-auto mb-3" />
          <p className="font-bold text-lg">Find Help</p>
        </button>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">You Are Safe Here</h3>
        <div className="space-y-3">
          {[
            { icon: '🔒', title: 'Confidential', text: 'Private and encrypted' },
            { icon: '💜', title: 'Supportive', text: 'Non-judgmental space' },
            { icon: '⚖️', title: 'Legal Support', text: 'Legal advocates available' },
            { icon: '🩺', title: 'Medical Help', text: 'Trauma specialists' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-4 p-4 bg-purple-50 rounded-xl">
              <div className="text-3xl">{item.icon}</div>
              <div>
                <h4 className="font-bold">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const ProfessionalsView = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Professional Support</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search professionals..."
            className="w-full pl-10 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none"
          />
        </div>
      </div>

      {professionals.map((prof) => (
        <div key={prof.id} className="bg-white rounded-3xl p-6 shadow-lg">
          <div className="flex gap-4">
            <div className="text-6xl">{prof.image}</div>
            <div className="flex-1">
              <h3 className="text-xl font-bold">{prof.name}</h3>
              <p className="text-purple-600 font-semibold">{prof.specialty}</p>
              
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Award className="text-purple-500" size={16} />
                  {prof.experience}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="text-purple-500" size={16} />
                  {prof.location}
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  {prof.rating} ({prof.reviews})
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mt-2">{prof.bio}</p>
              
              <div className="flex items-center justify-between mt-4 pt-3 border-t-2 border-gray-100">
                <span className="font-bold text-lg">{prof.fee}</span>
                <div className="flex gap-2">
                  <button className="px-4 py-2 border-2 border-purple-500 text-purple-600 rounded-xl font-semibold hover:bg-purple-50 transition-all flex items-center gap-2">
                    <MessageCircle size={18} />
                    Message
                  </button>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-all flex items-center gap-2">
                    <Calendar size={18} />
                    Book
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const ChatView = () => (
    <div className="bg-white rounded-3xl shadow-lg flex flex-col h-[600px]">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-t-3xl text-white">
        <h2 className="text-2xl font-bold">HerVoice AI Support</h2>
        <p className="text-sm text-white/80 mt-1">Confidential and safe 💜</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {chatMessages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.sender === 'user' ? 'bg-purple-500 text-white rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none'
            }`}>
              <p className="whitespace-pre-line">{msg.text}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t-2">
        <div className="flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleChatSend()}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:border-purple-400"
          />
          <button
            onClick={handleChatSend}
            className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition-all"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-purple-200">
      {showAuth && <AuthModal />}
      {showEmergency && <EmergencyModal />}

      <div className="bg-white shadow-lg sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                H
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">HerVoice</h1>
                <p className="text-xs text-gray-500">Women Support Platform</p>
              </div>
            </div>
            
            {!isLoggedIn ? (
              <button
                onClick={() => setShowAuth(true)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all"
              >
                Sign In
              </button>
            ) : (
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                U
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {!isLoggedIn ? (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-6xl mx-auto mb-6">
              💜
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Your Voice Matters</h2>
            <p className="text-xl text-gray-600 mb-8">Safe space for women to speak, heal, and find support</p>
            <button
              onClick={() => setShowAuth(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all inline-flex items-center gap-2"
            >
              Get Started <Shield size={24} />
            </button>
          </div>
        ) : (
          <>
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {[
                { id: 'home', label: 'Home', icon: Home },
                { id: 'chat', label: 'AI Support', icon: MessageCircle },
                { id: 'professionals', label: 'Professionals', icon: Users }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setCurrentView(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${
                    currentView === tab.id ? 'bg-purple-600 text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  <tab.icon size={18} />
                  {tab.label}
                </button>
              ))}
            </div>

            {currentView === 'home' && <HomeView />}
            {currentView === 'chat' && <ChatView />}
            {currentView === 'professionals' && <ProfessionalsView />}
          </>
        )}
      </div>
    </div>
  );
};

export default HerVoice;