"use client";

import React from "react";
import Image from "next/image";
import { MessageCircle, ShieldCheck, ArrowRight, Lock, HeartHandshake } from "lucide-react";
import { SITE_CONFIG } from "../constants/links";

export default function CtaBanner() {
  return (
    <section id="contato" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative rounded-3xl sm:rounded-[36px] overflow-hidden bg-gradient-to-br from-[#361752] via-[#48236B] to-[#26113B] text-white p-8 sm:p-14 lg:p-16 border-2 border-[#C6934B]/40 shadow-2xl">
          
          {/* Decorative Glows */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#C6934B]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#7B3BA8]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#D8A85F] text-xs font-bold uppercase tracking-wider">
                <HeartHandshake className="w-4 h-4" />
                <span>Atendimento Seguro e Confidencial</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white">
                Não enfrente esse momento de incerteza sozinho. <span className="text-[#D8A85F]">Proteja quem você ama.</span>
              </h2>

              <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
                Cada dia de espera pode fazer a diferença na segurança e estabilidade dos seus filhos. Converse diretamente com a Dra. Natacha Pequeno e receba uma orientação jurídica especializada e humana.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-4 pt-2 text-xs text-white/90">
                <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-lg border border-white/10">
                  <Lock className="w-3.5 h-3.5 text-[#D8A85F]" />
                  <span>Sigilo Absoluto</span>
                </div>
                <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-lg border border-white/10">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D8A85F]" />
                  <span>Família, DEPCA e Lei Maria da Penha</span>
                </div>
              </div>

              {/* CTA WhatsApp Button */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <a
                  href={SITE_CONFIG.getWhatsAppUrl(
                    "Olá, Dra. Natacha Pequeno! Vi seu site e gostaria de agendar um atendimento para orientar o meu caso."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#C6934B] to-[#D8A85F] hover:from-[#D8A85F] hover:to-[#C6934B] text-[#26113B] px-8 py-4 rounded-2xl font-bold text-sm sm:text-base shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 group"
                >
                  <MessageCircle className="w-5 h-5 text-[#26113B] group-hover:scale-110 transition-transform" />
                  <span>Falar com a Dra. Natacha no WhatsApp</span>
                  <ArrowRight className="w-4 h-4 text-[#26113B] group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Right Mini Card */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-full max-w-[280px] bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center space-y-4">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-[#C6934B]/40">
                  <Image
                    src="/natacha6.webp"
                    alt="Dra. Natacha Pequeno"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-serif font-bold text-base text-white">Dra. Natacha Pequeno</p>
                  <p className="text-xs text-[#D8A85F] font-medium">Advogada Especialista</p>
                  <p className="text-[11px] text-white/70 mt-1">OAB/AM • Família, DEPCA e Maria da Penha</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
