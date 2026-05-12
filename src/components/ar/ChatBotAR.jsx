// components/ChatBotAR.jsx
'use client';
import { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle } from 'lucide-react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [currentStep, setCurrentStep] = useState('initial');

  const messagesEndRef = useRef(null);

  // Centers data matching the app (Arabic)
  const centers = [
    { 
      name: 'مركز التقنية والابتكار', 
      id: 'tech',
      pdfPath: '/pdf/centers_tech.pdf'
    },
    { 
      name: 'مركز التصميم والإبداع', 
      id: 'design',
      pdfPath: '/pdf/centers_design.pdf'
    },
    { 
      name: 'معهد اللغات', 
      id: 'language',
      pdfPath: '/pdf/centers_language.pdf'
    },
    { 
      name: 'مركز ريادة الأعمال', 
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
      text: 'مرحباً! أهلاً بك في مبادرة التعلم مدى الحياة. كيف يمكنني مساعدتك اليوم؟',
      options: [
        'عرض أهداف المنصة',
        'تصفح المراكز التعليمية',
        'عرض شركائنا',
        'معلومات الاتصال'
      ]
    };
    setMessages([initialMessage]);
    setCurrentStep('initial');
  };

  const handleOptionSelect = (option) => {
    addMessage('user', option);
    
    switch(option) {
      case 'عرض أهداف المنصة':
        handleObjectivesRequest();
        break;
      case 'تصفح المراكز التعليمية':
        handleCentersRequest();
        break;
      case 'عرض شركائنا':
        handlePartnersRequest();
        break;
      case 'معلومات الاتصال':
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
      text: 'إليك أهداف وغايات المنصة. يمكنك تحميل وثيقة PDF التفصيلية:',
      pdf: {
        title: 'أهداف المنصة',
        path: '/pdf/objectives.pdf',
        filename: 'lifelong-learning-objectives.pdf'
      }
    };
    setMessages(prev => [...prev, objectivesMessage]);
    setTimeout(() => {
      const followUpMessage = {
        type: 'bot',
        text: 'هل هناك أي شيء آخر يمكنني مساعدتك به؟',
        options: [
          'تصفح المراكز التعليمية',
          'عرض شركائنا',
          'معلومات الاتصال'
        ]
      };
      setMessages(prev => [...prev, followUpMessage]);
    }, 500);
    setCurrentStep('initial');
  };

  const handleCentersRequest = () => {
    const centersMessage = {
      type: 'bot',
      text: 'لدينا 4 مراكز تعليمية متخصصة. أي منها تود معرفة المزيد عنه؟',
      options: centers.map(c => c.name)
    };
    setMessages(prev => [...prev, centersMessage]);
    setCurrentStep('centers_menu');
  };

  const handleCenterDetails = (center) => {
    const centerMessage = {
      type: 'bot',
      text: `إليك معلومات تفصيلية عن ${center.name}، بما في ذلك تفاصيل الاتصال والبرامج المتاحة:`,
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
        text: 'هل تود استكشاف مركز آخر أو الحصول على معلومات مختلفة؟',
        options: [
          'تصفح المراكز التعليمية',
          'عرض شركائنا',
          'عرض أهداف المنصة'
        ]
      };
      setMessages(prev => [...prev, followUpMessage]);
    }, 500);
    setCurrentStep('initial');
  };

  const handlePartnersRequest = () => {
    const partnersMessage = {
      type: 'bot',
      text: 'إليك القائمة الكاملة لشركائنا مع معلومات الاتصال الخاصة بهم:',
      pdf: {
        title: 'شركاؤنا',
        path: '/pdf/partners_list.pdf',
        filename: 'partners-contact-list.pdf'
      }
    };
    setMessages(prev => [...prev, partnersMessage]);
    setTimeout(() => {
      const followUpMessage = {
        type: 'bot',
        text: 'هل هناك أي شيء آخر تود معرفته؟',
        options: [
          'تصفح المراكز التعليمية',
          'عرض أهداف المنصة',
          'معلومات الاتصال'
        ]
      };
      setMessages(prev => [...prev, followUpMessage]);
    }, 500);
    setCurrentStep('initial');
  };

  const handleContactRequest = () => {
    const contactMessage = {
      type: 'bot',
      text: 'يمكنك تحميل معلومات الاتصال الكاملة بما في ذلك جميع المراكز والشركاء:',
      pdf: {
        title: 'معلومات الاتصال',
        path: '/pdf/centers_all.pdf',
        filename: 'all-centers-contact.pdf'
      }
    };
    setMessages(prev => [...prev, contactMessage]);
    setTimeout(() => {
      const followUpMessage = {
        type: 'bot',
        text: 'كيف يمكنني مساعدتك أيضاً؟',
        options: [
          'تصفح المراكز التعليمية',
          'عرض شركائنا',
          'عرض أهداف المنصة'
        ]
      };
      setMessages(prev => [...prev, followUpMessage]);
    }, 500);
    setCurrentStep('initial');
  };

  const handleUnknownRequest = () => {
    const unknownMessage = {
      type: 'bot',
      text: 'لست متأكداً من كيفية المساعدة في ذلك. يرجى اختيار أحد الخيارات أدناه:',
      options: [
        'عرض أهداف المنصة',
        'تصفح المراكز التعليمية',
        'عرض شركائنا',
        'معلومات الاتصال'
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
        className="fixed bottom-6 right-6 bg-gradient-to-r from-primary to-accent text-white p-4 rounded-full shadow-lg z-50 transition-all duration-300 hover:scale-110"
        aria-label="فتح المحادثة"
      >
        <MessageCircle size={48} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-36 right-12 w-80 h-[550px] bg-white dark:bg-slate-800 rounded-lg shadow-xl z-50 flex flex-col border border-gray-200 dark:border-slate-700">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-accent text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-semibold">المساعد التعليمي</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 rounded-full p-1 transition-colors"
              aria-label="إغلاق المحادثة"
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
                          className="block w-full text-right p-2 bg-gray-100 dark:bg-slate-700 hover:bg-primary/10 dark:hover:bg-primary/20 rounded text-sm transition-colors"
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
                        className="block w-full text-right p-3 bg-accent/10 hover:bg-accent/20 border border-accent rounded text-sm transition-colors"
                      >
                        <span className="text-lg ml-2">📄</span>
                        <span className="font-medium">تحميل: {message.pdf.title}</span>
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
              🔄 بدء محادثة جديدة
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;