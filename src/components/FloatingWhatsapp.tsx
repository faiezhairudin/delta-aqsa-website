import React, { useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';

export const FloatingWhatsapp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Array<{ text: string; sender: 'user' | 'admin'; time: string }>>([
    {
      text: 'Assalamualaikum! Saya Ustazah Hidayah dari DELTA AQSA. Ada apa-apa yang boleh saya bantu berkenaan pendaftaran kelas Al-Quran atau tajaan infak?',
      sender: 'admin',
      time: 'Baru sahaja'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMsg = message;
    const time = new Date().toLocaleTimeString('ms-MY', { hour: '2-digit', minute: '2-digit' });
    
    // Add User Message
    setMessages(prev => [...prev, { text: userMsg, sender: 'user', time }]);
    setMessage('');
    setIsTyping(true);

    // Simulate Admin Auto-Reply
    setTimeout(() => {
      setIsTyping(false);
      let reply = 'Terima kasih atas mesej anda. Pihak kami sedang menyemak jadual dan kekosongan kelas. Kami akan menghubungi anda semula sebentar lagi di talian ini insya-Allah.';
      
      if (userMsg.toLowerCase().includes('yuran') || userMsg.toLowerCase().includes('harga')) {
        reply = 'Yuran komitmen kami bermula RM70 - RM90 sebulan bergantung kepada modul. Kami juga menyediakan biasiswa penuh tajaan asnaf sekiranya berkelayakan. Anda boleh terus meneliti butiran di laman utama kami!';
      } else if (userMsg.toLowerCase().includes('infak') || userMsg.toLowerCase().includes('derma')) {
        reply = 'Alhamdulillah, terima kasih atas niat jariah anda. Anda boleh menyumbang terus secara online melalui butang "Infak Kasih" di web ini. Transaksi adalah telus dan dikemas kini secara langsung.';
      }

      setMessages(prev => [...prev, { text: reply, sender: 'admin', time }]);
    }, 1500);
  };

  return (
    <div id="floating-whatsapp-container" className="fixed bottom-6 right-6 z-50 font-sans">
      
      {/* Floating Green Circle Trigger */}
      {!isOpen && (
        <button
          id="btn-whatsapp-floating-trigger"
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-emerald-900 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-emerald-950 hover:scale-105 active:scale-95 transition-all cursor-pointer relative group animate-bounce"
        >
          {/* Notification Indicator */}
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white animate-pulse" />
          <MessageSquare className="w-6 h-6 fill-white/10" />
          
          {/* Floating Tooltip text */}
          <span className="absolute right-16 bg-slate-900 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow border border-slate-800">
            Hubungi Ustazah (WhatsApp)
          </span>
        </button>
      )}

      {/* Interactive Chat Window */}
      {isOpen && (
        <div id="whatsapp-chat-box" className="bg-white rounded-2xl w-80 sm:w-88 shadow-2xl border border-stone-200/80 overflow-hidden flex flex-col max-h-[420px] animate-in slide-in-from-bottom-5 duration-200">
          
          {/* Chat Header */}
          <div className="bg-emerald-900 text-white p-4 flex items-center justify-between border-b border-emerald-950">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-50 overflow-hidden border-2 border-emerald-900/10 shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80" 
                  alt="Ustazah Nurul Hidayah"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-bold text-sm block leading-tight">Ustazah Nurul Hidayah</span>
                <span className="text-[10px] text-emerald-300 block">Aktif Sedia Membantu</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-emerald-100 hover:text-white p-1 rounded-lg hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages Log */}
          <div className="p-4 flex-grow overflow-y-auto space-y-3 bg-[#FAF9F5] min-h-[220px]">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col max-w-[85%] ${msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
              >
                <div className={`p-3 rounded-2xl text-xs sm:text-xs leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-emerald-900 text-white rounded-tr-none' 
                    : 'bg-white text-slate-800 rounded-tl-none shadow-sm border border-stone-200/20'
                }`}>
                  {msg.text}
                </div>
                <span className="text-[9px] text-stone-500 mt-1 px-1">{msg.time}</span>
              </div>
            ))}

            {isTyping && (
              <div className="mr-auto max-w-[85%] flex flex-col items-start">
                <div className="p-3 bg-white text-stone-500 rounded-2xl rounded-tl-none text-xs shadow-sm flex items-center gap-1.5 border border-stone-200/20">
                  <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce delay-75" />
                  <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce delay-150" />
                </div>
              </div>
            )}
          </div>

          {/* Quick templates shortcut */}
          <div className="bg-stone-50 p-2 border-t border-stone-200/40 flex gap-1.5 overflow-x-auto text-[10px] font-bold text-slate-750 shrink-0 font-sans">
            <button 
              onClick={() => setMessage('Bagaimana struktur yuran bulanan?')} 
              className="px-2.5 py-1 rounded bg-white border border-stone-200/40 hover:border-emerald-900/30 shrink-0 cursor-pointer"
            >
              Info Yuran 💰
            </button>
            <button 
              onClick={() => setMessage('Bagaimana saya mahu berinfak?')} 
              className="px-2.5 py-1 rounded bg-white border border-stone-200/40 hover:border-emerald-900/30 shrink-0 cursor-pointer"
            >
              Sumbangan Infak ❤️
            </button>
            <button 
              onClick={() => setMessage('Ada kelas fizikal Shah Alam?')} 
              className="px-2.5 py-1 rounded bg-white border border-stone-200/40 hover:border-emerald-900/30 shrink-0 cursor-pointer"
            >
              Lokasi Premis 📍
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-stone-200/40 flex items-center gap-2 shrink-0">
            <input
              type="text"
              placeholder="Tulis mesej anda..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-grow bg-[#FAF9F5] border border-stone-200/40 hover:border-emerald-900/30 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-900/20"
            />
            <button
              type="submit"
              className="bg-emerald-900 text-white p-2 rounded-xl hover:bg-emerald-950 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
};
