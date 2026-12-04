"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { SITE_CONFIG } from "../constants/links";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 2.5 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 group">
      
      {/* Tooltip / Speech Bubble */}
      {showTooltip && (
        <div className="relative bg-white text-[#26113B] text-xs font-semibold py-2.5 px-4 rounded-2xl shadow-xl border border-[#48236B]/15 max-w-[240px] animate-in fade-in slide-in-from-bottom-2 duration-300 flex items-start gap-2">
          <div>
            <p className="font-bold text-[#48236B]">Dra. Natacha Pequeno</p>
            <p className="text-[11px] text-[#5C5565] font-normal leading-tight mt-0.5">
              Olá! Precisa de orientação sobre família, DEPCA ou Lei Maria da Penha? Clique para falar comigo.
            </p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-[#847D8E] hover:text-[#26113B] p-0.5 shrink-0"
            aria-label="Fechar mensagem"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          
          {/* Arrow pointing down to button */}
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white rotate-45 border-r border-b border-[#48236B]/15" />
        </div>
      )}

      {/* Main WhatsApp Button */}
      <a
        href={SITE_CONFIG.getWhatsAppUrl(
          "Olá, Dra. Natacha Pequeno! Estive no seu site e gostaria de orientação jurídica especializada."
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-2xl whatsapp-pulse transition-all duration-300 transform hover:scale-110 active:scale-95 border-2 border-white"
        aria-label="Conversar no WhatsApp com a Dra. Natacha Pequeno"
      >
        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-current text-white" />
        
        {/* Online Indicator Badge */}
        <span className="absolute top-0 right-0 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
        </span>
      </a>
    </div>
  );
}
