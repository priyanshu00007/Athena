import { useState, useCallback } from 'react';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export function useChatbot() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: 'assistant', text: "Hey! I'm JoyAI, your viral growth partner. Ask me about our strategies, pricing, or calculate your retention score!" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: chatInput };
    setChatMessages(prev => [...prev, userMsg]);
    const prompt = chatInput.toLowerCase();
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      let responseText = "That's a fantastic question! We build high-converting content with psychological hooks. Can I hook you up with our lead strategy consultant for a custom audit?";

      if (prompt.includes('price') || prompt.includes('cost') || prompt.includes('pricing') || prompt.includes('plan')) {
        responseText = "Our plans start at $1499/mo (or $1199 billed annually). Our most popular plan is 'The Growth Accelerator' which includes 12 high-end custom videos and dedicated strategist access!";
      } else if (prompt.includes('reels') || prompt.includes('shorts') || prompt.includes('tiktok')) {
        responseText = "We specialize in high-retention short form! We use fast-paced splices, premium typography, custom SFX, and dopamine-loops to stop the scroll. Our clients average +340% view retention.";
      } else if (prompt.includes('how') || prompt.includes('process') || prompt.includes('workflow')) {
        responseText = "Our workflow is fully digital and streamlined. Step 1: Hook Strategy, Step 2: High-End Assembly, Step 3: Motion FX & Sound, Step 4: A/B Thumbnail test, Step 5: High-Impact Release.";
      } else if (prompt.includes('calculator') || prompt.includes('views') || prompt.includes('revenue')) {
        responseText = "You can use our interactive Viral Growth Calculator right on this page! It computes expected monthly conversions based on your average viewer counts and product AOV.";
      }

      setChatMessages(prev => [...prev, { role: 'assistant', text: responseText }]);
      setIsTyping(false);
    }, 1200);
  }, [chatInput]);

  return {
    isChatOpen,
    setIsChatOpen,
    chatMessages,
    chatInput,
    setChatInput,
    isTyping,
    handleSendMessage,
  };
}
