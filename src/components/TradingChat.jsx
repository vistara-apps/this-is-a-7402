import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader } from 'lucide-react';

function TradingChat({ user }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: "Hello! I'm your AI Trading Coach. I can help you analyze your trading patterns, suggest optimal trading times, and prevent overtrading. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const aiResponses = {
    performance: "Based on your trading history, your win rate is 68.2% with an average hold time of 2.3 hours. I notice your performance improves significantly during 2-4 PM EST when market volatility is optimal for your trading style.",
    
    patterns: "I've identified a concerning pattern: you tend to make impulsive trades after losses, which reduces your win rate by 15%. I recommend implementing a 15-minute cooldown period after any losing trade.",
    
    hours: "Your optimal trading windows are: 9:30-11:00 AM (market open volatility) and 2:00-4:00 PM EST (afternoon momentum). Avoid trading during lunch hours (12-2 PM) when your success rate drops to 45%.",
    
    overtrading: "You've exceeded your daily trade limit 3 times this week. Consider setting strict position limits and using my alerts to prevent emotional decision-making. Quality over quantity is key.",
    
    default: "I can help you with performance analysis, pattern identification, optimal trading hours, and overtrading prevention. What specific aspect of your trading would you like to improve?"
  };

  const getAIResponse = (message) => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('performance') || lowerMessage.includes('stats')) {
      return aiResponses.performance;
    } else if (lowerMessage.includes('pattern') || lowerMessage.includes('behavior')) {
      return aiResponses.patterns;
    } else if (lowerMessage.includes('time') || lowerMessage.includes('hours') || lowerMessage.includes('when')) {
      return aiResponses.hours;
    } else if (lowerMessage.includes('overtrading') || lowerMessage.includes('too much') || lowerMessage.includes('limit')) {
      return aiResponses.overtrading;
    } else {
      return aiResponses.default;
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiMessage = {
        id: messages.length + 2,
        type: 'ai',
        content: getAIResponse(inputValue),
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    "How's my performance?",
    "When should I trade?",
    "Am I overtrading?",
    "Show me my patterns"
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-200px)]">
      <div className="bg-surface rounded-xl p-4 mb-4 card-shadow">
        <h2 className="text-lg font-semibold mb-2">🤖 AI Trading Coach</h2>
        <p className="text-sm text-text-secondary">
          Ask me anything about your trading performance, patterns, or optimal timing.
        </p>
      </div>

      {/* Quick Questions */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {quickQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => setInputValue(question)}
              className="px-3 py-1 bg-surface text-text-secondary text-sm rounded-lg hover:bg-gray-700 transition-colors"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto mb-4">
        {messages.map(message => (
          <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex items-start space-x-3 max-w-[85%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.type === 'ai' ? 'bg-primary' : 'bg-accent'
              }`}>
                {message.type === 'ai' ? (
                  <Bot size={16} className="text-white" />
                ) : (
                  <User size={16} className="text-white" />
                )}
              </div>
              
              <div className={`rounded-xl p-3 ${
                message.type === 'ai' 
                  ? 'bg-surface text-text-primary' 
                  : 'bg-primary text-white'
              }`}>
                <p className="text-sm leading-relaxed">{message.content}</p>
                <div className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div className="bg-surface rounded-xl p-3">
                <div className="flex items-center space-x-2">
                  <Loader size={16} className="animate-spin text-primary" />
                  <span className="text-sm text-text-secondary">AI is thinking...</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex space-x-2">
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask your AI coach anything..."
          className="flex-1 bg-surface rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary resize-none focus:outline-none focus:ring-2 focus:ring-primary"
          rows={1}
          disabled={isLoading}
        />
        <button
          onClick={handleSendMessage}
          disabled={!inputValue.trim() || isLoading}
          className="bg-primary text-white rounded-lg px-4 py-3 hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}

export default TradingChat;