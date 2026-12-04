"use client";

import React from "react";
import Image from "next/image";
import { MessageCircle, ShieldCheck, Scale, Award, GraduationCap, ChevronRight, CheckCircle2, HeartHandshake } from "lucide-react";
import { SITE_CONFIG, getPracticeYears } from "../constants/links";

export default function Hero() {
  const practiceYears = getPracticeYears();
  return (
    <section
      id="inicio"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-[#FAF6FD]/60 via-[#FDFCFB] to-[#F8F6F3]"
    >
      {/* Background Decorative Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-[#48236B]/5 via-[#C6934B]/10 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-[#C6934B]/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column - Copy & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Top Pill / Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#48236B]/5 border border-[#48236B]/15 text-[#48236B] text-xs sm:text-sm font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#C6934B] animate-ping shrink-0" />
              <span>FAMÍLIA, DEPCA E LEI MARIA DA PENHA</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#26113B] leading-[1.15]">
              Defesa jurídica <span className="bg-gradient-gold-text">firme e humanizada</span> para o bem mais precioso: <span className="bg-gradient-purple-text">sua família.</span>
            </h1>

            {/* Subtitle / Proposta de Valor */}
            <p className="text-base sm:text-lg text-[#5C5565] leading-relaxed max-w-2xl font-normal">
              Especialista em <strong>causas de alta complexidade</strong> envolvendo <strong>Direito de Família</strong>, <strong>proteção criminal infantojuvenil (DEPCA)</strong> e <strong>Lei Maria da Penha</strong> (atuação dedicada a mulheres e homens). Mais de <span suppressHydrationWarning>{practiceYears}</span> anos de atuação estratégica com acolhimento real e técnica rigorosa.
            </p>

            {/* Credential Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl pt-1">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#48236B]/10 shadow-xs">
                <div className="p-2 rounded-lg bg-[#FAF6FD] text-[#48236B]">
                  <Scale className="w-4 h-4 text-[#C6934B]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#26113B]">+<span suppressHydrationWarning>{practiceYears}</span> Anos de Prática</p>
                  <p className="text-[11px] text-[#847D8E]">Desde 2016 em causas complexas</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#48236B]/10 shadow-xs">
                <div className="p-2 rounded-lg bg-[#FAF6FD] text-[#48236B]">
                  <Award className="w-4 h-4 text-[#C6934B]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#26113B]">Conselheira CEDCA/AM</p>
                  <p className="text-[11px] text-[#847D8E]">Conselho Estadual dos Direitos</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#48236B]/10 shadow-xs">
                <div className="p-2 rounded-lg bg-[#FAF6FD] text-[#48236B]">
                  <GraduationCap className="w-4 h-4 text-[#C6934B]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#26113B]">Profª Universitária</p>
                  <p className="text-[11px] text-[#847D8E]">VP OAB vai à Escola</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3 w-full sm:w-auto">
              <a
                href={SITE_CONFIG.getWhatsAppUrl(
                  "Olá, Dra. Natacha Pequeno! Gostaria de agendar uma conversa confidencial sobre meu caso."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#48236B] to-[#361752] hover:from-[#361752] hover:to-[#26113B] text-white px-8 py-4 rounded-xl font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 border border-[#C6934B]/40 group"
              >
                <MessageCircle className="w-5 h-5 text-[#D8A85F] group-hover:scale-110 transition-transform" />
                <span>Conversar com a Dra. Natacha</span>
                <ChevronRight className="w-4 h-4 text-[#D8A85F] opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </a>

              <a
                href="#atuacao"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-semibold text-[#48236B] bg-white hover:bg-[#FAF6FD] border border-[#48236B]/20 transition-all duration-300 shadow-xs"
              >
                <span>Conhecer Atuação</span>
              </a>
            </div>

            {/* Trust Line */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 pt-2 text-xs text-[#5C5565]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#C6934B]" />
                <span>Atendimento 100% Sigiloso</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#C6934B]" />
                <span>Atuação em Manaus/AM e Online</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#C6934B]" />
                <span>Atuação na DEPCA e Lei Maria da Penha</span>
              </div>
            </div>

          </div>

          {/* Right Column - Hero Visual with Photo */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            
            {/* Background Decorative Rings */}
            <div className="relative w-full max-w-[420px]">
              
              {/* Gold & Purple ambient circles */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#48236B]/30 via-[#C6934B]/30 to-[#48236B]/20 rounded-3xl blur-lg opacity-70" />
              
              {/* Main Image Container */}
              <div className="relative bg-gradient-to-b from-[#FAF6FD] to-white rounded-3xl p-3 sm:p-4 border-2 border-[#C6934B]/30 shadow-2xl">
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#361752]/5">
                  <Image
                    src="/natacha5.webp"
                    alt="Dra. Natacha Pequeno - Advogada Especialista em Família, DEPCA e Lei Maria da Penha"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-top hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle Gradient Shadow at bottom for text readability */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#26113B]/90 via-[#26113B]/45 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                    <p className="font-serif text-lg font-bold text-white leading-tight">Dra. Natacha Pequeno</p>
                    <p className="text-xs text-[#D8A85F] font-medium">Advogada • OAB/AM • Família, DEPCA e Maria da Penha</p>
                  </div>
                </div>

                {/* Integrated Quote Footer (no overlap with image text on mobile/desktop) */}
                <div className="mt-3 bg-[#FAF6FD]/90 p-3.5 rounded-2xl border border-[#C6934B]/25">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#48236B] rounded-xl text-white shrink-0">
                      <HeartHandshake className="w-4 h-4 text-[#D8A85F]" />
                    </div>
                    <div>
                      <p className="text-xs italic font-semibold text-[#26113B] leading-snug">
                        &ldquo;Humana antes de qualquer título.&rdquo;
                      </p>
                      <p className="text-[11px] text-[#847D8E] mt-0.5 font-semibold">
                        Mãe e Defensora da Infância e da Família
                      </p>
                    </div>
                  </div>
                </div>

                {/* Top Floating Badge */}
                <div className="absolute -top-3 right-3 sm:-right-3 bg-[#48236B] text-white py-1.5 px-3.5 rounded-full shadow-lg border border-[#C6934B] flex items-center gap-1.5 z-20">
                  <ShieldCheck className="w-4 h-4 text-[#D8A85F]" />
                  <span className="text-[11px] font-bold tracking-wider">DEFESA INTEGRADA</span>
                </div>

              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
