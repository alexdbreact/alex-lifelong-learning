// components/ChatBotEN.jsx
'use client';
import { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle } from 'lucide-react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [currentStep, setCurrentStep] = useState('initial');

  const messagesEndRef = useRef(null);

  // Centers data matching the app
  const centers = [
    { 
      name: 'Tech & Innovation Hub', 
      id: 'tech',
      pdfPath: '/pdf/centers_tech.pdf'
    },
    { 
      name: 'Design & Creativity Center', 
      id: 'design',
      pdfPath: '/pdf/centers_design.pdf'
    },
    { 
      name: 'Language Institute', 
      id: 'language',
      pdfPath: '/pdf/centers_language.pdf'
    },
    { 
      name: 'Entrepreneurship Center', 
      id: 'business',
      pdfPath: '/pdf/centers_business.pdf'
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      showInitialOptions();
    }
  }, [isOpen]);

  const showInitialOptions = () => {
    const initialMessage = {
      type: 'bot',
      text: 'Hello! Welcome to the Lifelong Learning Initiative. How can I help you today?',
      options: [
        'View Platform Objectives',
        'Browse Learning Centers',
        'View Our Partners',
        'Contact Information'
      ]
    };
    setMessages([initialMessage]);
    setCurrentStep('initial');
  };

  const handleOptionSelect = (option) => {
    addMessage('user', option);
    
    switch(option) {
      case 'View Platform Objectives':
        handleObjectivesRequest();
        break;
      case 'Browse Learning Centers':
        handleCentersRequest();
        break;
      case 'View Our Partners':
        handlePartnersRequest();
        break;
      case 'Contact Information':
        handleContactRequest();
        break;
      default:
        // Handle center selection
        const selectedCenter = centers.find(c => option.includes(c.name));
        if (selectedCenter) {
          handleCenterDetails(selectedCenter);
        } else {
          handleUnknownRequest();
        }
    }
  };

  const handleObjectivesRequest = () => {
    const objectivesMessage = {
      type: 'bot',
      text: 'Here are our platform objectives and goals. You can download the detailed PDF document:',
      pdf: {
        title: 'Platform Objectives',
        path: '/pdf/objectives.pdf',
        filename: 'lifelong-learning-objectives.pdf'
      }
    };
    setMessages(prev => [...prev, objectivesMessage]);
    setTimeout(() => {
      const followUpMessage = {
        type: 'bot',
        text: 'Is there anything else I can help you with?',
        options: [
          'Browse Learning Centers',
          'View Our Partners',
          'Contact Information'
        ]
      };
      setMessages(prev => [...prev, followUpMessage]);
    }, 500);
    setCurrentStep('initial');
  };

  const handleCentersRequest = () => {
    const centersMessage = {
      type: 'bot',
      text: 'We have 4 specialized learning centers. Which one would you like to know more about?',
      options: centers.map(c => c.name)
    };
    setMessages(prev => [...prev, centersMessage]);
    setCurrentStep('centers_menu');
  };

  const handleCenterDetails = (center) => {
    const centerMessage = {
      type: 'bot',
      text: `Here is detailed information about the ${center.name}, including contact details and available programs:`,
      pdf: {
        title: center.name,
        path: center.pdfPath,
        filename: `${center.id}_center_info.pdf`
      }
    };
    setMessages(prev => [...prev, centerMessage]);
    setTimeout(() => {
      const followUpMessage = {
        type: 'bot',
        text: 'Would you like to explore another center or get different information?',
        options: [
          'Browse Learning Centers',
          'View Our Partners',
          'View Platform Objectives'
        ]
      };
      setMessages(prev => [...prev, followUpMessage]);
    }, 500);
    setCurrentStep('initial');
  };

  const handlePartnersRequest = () => {
    const partnersMessage = {
      type: 'bot',
      text: 'Here is the complete list of our partners with their contact information:',
      pdf: {
        title: 'Our Partners',
        path: '/pdf/partners_list.pdf',
        filename: 'partners-contact-list.pdf'
      }
    };
    setMessages(prev => [...prev, partnersMessage]);
    setTimeout(() => {
      const followUpMessage = {
        type: 'bot',
        text: 'Is there anything else you would like to know?',
        options: [
          'Browse Learning Centers',
          'View Platform Objectives',
          'Contact Information'
        ]
      };
      setMessages(prev => [...prev, followUpMessage]);
    }, 500);
    setCurrentStep('initial');
  };

  const handleContactRequest = () => {
    const contactMessage = {
      type: 'bot',
      text: 'You can download our complete contact information including all centers and partners:',
      pdf: {
        title: 'Contact Information',
        path: '/pdf/centers_all.pdf',
        filename: 'all-centers-contact.pdf'
      }
    };
    setMessages(prev => [...prev, contactMessage]);
    setTimeout(() => {
      const followUpMessage = {
        type: 'bot',
        text: 'How else can I assist you?',
        options: [
          'Browse Learning Centers',
          'View Our Partners',
          'View Platform Objectives'
        ]
      };
      setMessages(prev => [...prev, followUpMessage]);
    }, 500);
    setCurrentStep('initial');
  };

  const handleUnknownRequest = () => {
    const unknownMessage = {
      type: 'bot',
      text: 'I\'m not sure how to help with that. Please choose one of the options below:',
      options: [
        'View Platform Objectives',
        'Browse Learning Centers',
        'View Our Partners',
        'Contact Information'
      ]
    };
    setMessages(prev => [...prev, unknownMessage]);
    setCurrentStep('initial');
  };

  const addMessage = (type, text) => {
    setMessages(prev => [...prev, { type, text }]);
  };

  const downloadPDF = (path, filename) => {
    const link = document.createElement('a');
    link.href = path;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetChat = () => {
    setMessages([]);
    setCurrentStep('initial');
    showInitialOptions();
  };

  return (
    <>
      {/* Chat Icon */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 bg-gradient-to-r from-primary to-accent text-white p-4 rounded-full shadow-lg z-50 transition-all duration-300 hover:scale-110"
        aria-label="Open Chat"
      >
        <MessageCircle size={36} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 left-6 w-80 h-[550px] bg-white dark:bg-slate-800 rounded-lg shadow-xl z-50 flex flex-col border border-gray-200 dark:border-slate-700">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-accent text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-semibold">Learning Assistant</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 rounded-full p-1 transition-colors"
              aria-label="Close Chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-slate-900">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg p-3 ${
                    message.type === 'user'
                      ? 'bg-primary text-white rounded-br-none'
                      : 'bg-white dark:bg-slate-800 text-gray-800 dark:text-gray-200 border dark:border-slate-700 rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-line text-sm">{message.text}</p>
                  
                  {message.options && (
                    <div className="mt-3 space-y-2">
                      {message.options.map((option, optIndex) => (
                        <button
                          key={optIndex}
                          onClick={() => handleOptionSelect(option)}
                          className="block w-full text-left p-2 bg-gray-100 dark:bg-slate-700 hover:bg-primary/10 dark:hover:bg-primary/20 rounded text-sm transition-colors"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}

                  {message.pdf && (
                    <div className="mt-3">
                      <button
                        onClick={() => downloadPDF(message.pdf.path, message.pdf.filename)}
                        className="block w-full text-left p-3 bg-accent/10 hover:bg-accent/20 border border-accent rounded text-sm transition-colors"
                      >
                        <span className="text-lg mr-2">📄</span>
                        <span className="font-medium">Download: {message.pdf.title}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Footer */}
          <div className="p-4 border-t dark:border-slate-700 bg-white dark:bg-slate-800 rounded-b-lg">
            <button
              onClick={resetChat}
              className="w-full text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-accent transition-colors"
            >
              🔄 Start New Conversation
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;