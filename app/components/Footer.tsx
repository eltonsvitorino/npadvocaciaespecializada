"use client";

import React from "react";
import Image from "next/image";
import { MessageCircle, MapPin, ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "../constants/links";

function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#26113B] text-white pt-16 pb-12 border-t-2 border-[#C6934B]/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Logo & Bio (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative h-16 w-48 flex items-center bg-white/90 p-2 rounded-xl">
              <Image
                src="/logo-natacha.webp"
                alt="Dra. Natacha Pequeno Advocacia"
                fill
                className="object-contain"
              />
            </div>
            
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-sm">
              <strong>Dra. Natacha Pequeno</strong> | Advocacia Especializada em Defesa Integrada: Família, Criminal Infantil (DEPCA) e Lei Maria da Penha. Causas de alta complexidade, acolhimento humano e excelência jurídica desde 2016.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#C6934B] hover:text-[#26113B] flex items-center justify-center text-white transition-all duration-300 border border-white/10"
                aria-label="Instagram da Dra. Natacha Pequeno"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>

              <a
                href={SITE_CONFIG.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#25D366] hover:text-white flex items-center justify-center text-white transition-all duration-300 border border-white/10"
                aria-label="WhatsApp da Dra. Natacha Pequeno"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2: Áreas de Atuação (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-serif text-base font-bold text-[#D8A85F]">
              Áreas de Atuação
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              <li>
                <a href="#atuacao" className="hover:text-[#D8A85F] transition-colors">
                  Guarda Compartilhada e Unilateral
                </a>
              </li>
              <li>
                <a href="#atuacao" className="hover:text-[#D8A85F] transition-colors">
                  Lei Maria da Penha e Violência Doméstica (Mulheres e Homens)
                </a>
              </li>
              <li>
                <a href="#atuacao" className="hover:text-[#D8A85F] transition-colors">
                  Defesa e Atuação na DEPCA (Proteção Infantil)
                </a>
              </li>
              <li>
                <a href="#atuacao" className="hover:text-[#D8A85F] transition-colors">
                  Combate à Alienação Parental e Maus-tratos
                </a>
              </li>
              <li>
                <a href="#atuacao" className="hover:text-[#D8A85F] transition-colors">
                  Fixação e Execução de Pensão Alimentícia
                </a>
              </li>
              <li>
                <a href="#atuacao" className="hover:text-[#D8A85F] transition-colors">
                  Divórcio Humanizado e Partilha de Bens
                </a>
              </li>
              <li>
                <a href="#atuacao" className="hover:text-[#D8A85F] transition-colors">
                  Causas Complexas e Medidas Protetivas de Urgência
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contato & Localização (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-serif text-base font-bold text-[#D8A85F]">
              Contato Direto
            </p>

            <div className="space-y-3 text-xs sm:text-sm text-white/80">
              <a
                href={SITE_CONFIG.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[#D8A85F] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D8A85F] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-white">WhatsApp Oficial</span>
                  <span>{SITE_CONFIG.whatsappDisplay}</span>
                </div>
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[#D8A85F] transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#D8A85F] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-white">Instagram</span>
                  <span>@{SITE_CONFIG.instagramHandle}</span>
                </div>
              </a>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D8A85F] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-white">Localização</span>
                  <span>Manaus / Amazonas (Atendimento Nacional Online)</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-xs text-[#D8A85F] hover:text-white transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Voltar ao topo</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Legal Notice & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/50">
          <p>
            © {new Date().getFullYear()} Dra. Natacha Pequeno Advocacia Especializada. Todos os direitos reservados.
          </p>

          <p className="text-center sm:text-right max-w-md">
            Este site tem caráter estritamente informativo e institucional, em total conformidade com o Provimento nº 205/2021 e o Código de Ética e Disciplina da OAB.
          </p>
        </div>

      </div>
    </footer>
  );
}
