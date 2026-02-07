import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  time: Date;
}

const initialMessages: ChatMessage[] = [
  {
    sender: 'ai',
    text: "Hello! I'm your personal health assistant. How can I help you today?",
    time: new Date()
  }
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    // Add user message
    const userMessage: ChatMessage = {
      sender: 'user',
      text: inputValue,
      time: new Date()
    };
    
    setMessages([...messages, userMessage]);
    setInputValue('');
    
    // Simulate AI response after a short delay
    setTimeout(() => {
      let response = '';
      
      // Very simple pattern matching for demo purposes
      if (inputValue.toLowerCase().includes('meal plan') || inputValue.toLowerCase().includes('diet')) {
        response = "I'd be happy to help with that! To create a personalized meal plan, I need to know a bit more about you:\n• What's your current weight and height?\n• Do you have any dietary restrictions or preferences?\n• How active are you on a typical day?";
      } else if (inputValue.toLowerCase().includes('weight') || inputValue.toLowerCase().includes('lose weight')) {
        response = "Weight management is about creating healthy habits. Based on your profile, I recommend focusing on nutrient-dense foods and regular physical activity. Would you like me to create a customized plan?";
      } else if (inputValue.toLowerCase().includes('recipe') || inputValue.toLowerCase().includes('cook')) {
        response = "I have thousands of healthy recipes tailored to your preferences. What type of cuisine are you interested in today?";
      } else {
        response = "Thanks for your message. How else can I assist you with your health and nutrition today?";
      }
      
      const aiMessage: ChatMessage = {
        sender: 'ai',
        text: response,
        time: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      <Button
        id="chat-toggle"
        onClick={toggleChat}
        variant="gradient"
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-primary/50 transition-all duration-300 z-40"
      >
        <i className="ri-robot-line text-2xl"></i>
      </Button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-0 right-0 w-full md:w-96 h-[500px] glassmorphism bg-white/10 dark:bg-dark/90 backdrop-blur-md rounded-t-2xl md:rounded-2xl border border-white/10 shadow-2xl z-50 md:bottom-24 md:right-6"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center mr-3">
                  <i className="ri-robot-line text-white"></i>
                </div>
                <div>
                  <h4 className="font-medium">HealthAssist AI</h4>
                  <div className="flex items-center text-xs opacity-70">
                    <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                    <span>Online</span>
                  </div>
                </div>
              </div>
              
              <Button
                id="close-chat"
                onClick={toggleChat}
                variant="glass"
                size="icon"
                className="w-8 h-8 rounded-full"
              >
                <i className="ri-close-line"></i>
              </Button>
            </div>
            
            <div className="h-[calc(100%-128px)] p-4 overflow-y-auto">
              {messages.map((message, index) => (
                <div 
                  key={index} 
                  className={`flex items-start ${message.sender === 'user' ? 'justify-end mb-4' : 'mb-4'}`}
                >
                  {message.sender === 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex-shrink-0 flex items-center justify-center text-white mr-2">
                      <i className="ri-robot-line text-sm"></i>
                    </div>
                  )}
                  
                  <div className={`${
                    message.sender === 'user' 
                      ? 'glassmorphism bg-primary/10 rounded-lg rounded-tr-none' 
                      : 'glassmorphism bg-white/5 rounded-lg rounded-tl-none'
                  } p-3 max-w-[80%]`}>
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                  </div>
                  
                  {message.sender === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center ml-2">
                      <span className="text-xs">You</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="p-4 border-t border-white/10">
              <div className="flex items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  className="flex-1 px-4 py-2 rounded-l-full bg-white/5 border border-white/10 focus:outline-none focus:border-primary"
                  placeholder="Type your message..."
                />
                <Button
                  onClick={handleSendMessage}
                  variant="gradient"
                  className="px-4 py-2 rounded-r-full"
                >
                  <i className="ri-send-plane-fill"></i>
                </Button>
              </div>
              <div className="flex justify-between mt-2 text-xs opacity-70">
                <span>Powered by AI</span>
                <span>Type or use voice input</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
