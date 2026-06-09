import React from "react";
import { MessageCircle, PhoneCall } from "lucide-react";

interface FloatingButtonsProps {
  whatsappNumber: string;
  phoneNumber: string;
}

export default function FloatingButtons({ whatsappNumber, phoneNumber }: FloatingButtonsProps) {
  // Prepares the direct click-to-chat API URL
  const cleanPhone = phoneNumber.replace(/\D/g, "");
  const formattedPhone = cleanPhone.startsWith("91") ? cleanPhone : `91${cleanPhone}`;
  
  const whatsappUrl = `https://wa.me/${formattedPhone}?text=Hello%20%E0%A4%AC%E0%A4%BE%E0%A4%B2Vatika%21%20I%20am%20interested%20in%20learning%20more%20about%20admissions%20and%20courses.`;
  const callUrl = `tel:${cleanPhone}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4" id="floating-quick-call-triggers">
      {/* Floating Call Now Action */}
      <a
        href={callUrl}
        id="floating-call-now-button"
        className="flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-blue-600 to-sky-400 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-200 group relative"
        title="Call Our Center Directly"
      >
        <span className="absolute right-16 bg-[#070D19] border border-blue-900/50 text-cyan-300 text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-bold pointer-events-none shadow-xl">
          Call: 9098888246
        </span>
        <PhoneCall className="w-6 h-6 animate-pulse" />
      </a>

      {/* Floating WhatsApp Quick Chat Action */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-whatsapp-chat-button"
        className="flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-200 group relative"
        title="Chat on WhatsApp"
      >
        <div className="absolute -inset-1 rounded-full bg-emerald-500/30 animate-ping -z-10"></div>
        <span className="absolute right-16 bg-[#070D19] border border-blue-900/50 text-cyan-300 text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-bold pointer-events-none shadow-xl">
          WhatsApp Us: 9098888246
        </span>
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}
