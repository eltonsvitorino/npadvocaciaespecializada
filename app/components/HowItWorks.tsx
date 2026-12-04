"use client";

import React from "react";
import { MessageCircle, FileSearch, ShieldCheck, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "../constants/links";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: MessageCircle,
      title: "Contato Inicial Confidencial",
      desc: "Você entra em contato pelo WhatsApp com total sigilo. Faremos uma triagem prévia para entender a urgência e os pontos centrais da sua situação familiar.",
    },
    {
      number: "02",
      icon: FileSearch,
      title: "Diagnóstico & Estratégia",
      desc: "Realizamos a consulta (presencial em Manaus ou online) e analisamos documentos e provas para traçar a melhor estratégia cível e protetiva para seu caso.",
    },
    {
      number: "03",
      icon: ShieldCheck,
      title: "Ação Firme e Proteção",
      desc: "Ingressamos com as medidas cabíveis (pedidos de urgência, ações de guarda, acompanhamento na DEPCA, Lei Maria da Penha ou acordos) com acompanhamento próximo e transparente.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF6FD] border border-[#48236B]/15 text-[#48236B] text-xs font-bold uppercase tracking-wider">
            <span>Como Funciona</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#26113B] leading-tight">
            Uma jornada clara, segura e <span className="bg-gradient-gold-text">sem complicações</span>
          </h2>

          <p className="text-base sm:text-lg text-[#5C5565] leading-relaxed">
            Entenda como é estruturado o nosso atendimento desde o primeiro contato até a resolução do conflito.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative bg-[#FDFCFB] rounded-3xl p-8 border border-[#48236B]/10 hover:border-[#C6934B]/40 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Step Number Top */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-3xl sm:text-4xl font-black text-[#48236B]/20 group-hover:text-[#C6934B]/50 transition-colors">
                      {step.number}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF6FD] border border-[#48236B]/10 flex items-center justify-center text-[#48236B] group-hover:bg-[#48236B] group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6 text-[#C6934B] group-hover:text-[#D8A85F] transition-colors" />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[#26113B] mb-3 group-hover:text-[#48236B] transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-sm text-[#5C5565] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#48236B]/5 flex items-center gap-1 text-xs font-semibold text-[#48236B]">
                  <span>Passo {step.number} do processo</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Central CTA under steps */}
        <div className="text-center mt-14">
          <a
            href={SITE_CONFIG.getWhatsAppUrl(
              "Olá, Dra. Natacha Pequeno! Gostaria de dar o primeiro passo e conversar sobre a minha situação familiar."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#48236B] hover:bg-[#361752] text-white px-8 py-4 rounded-xl font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all duration-300 border border-[#C6934B]/30 group"
          >
            <MessageCircle className="w-5 h-5 text-[#D8A85F] group-hover:scale-110 transition-transform" />
            <span>Dar o primeiro passo pelo WhatsApp</span>
            <ArrowRight className="w-4 h-4 text-[#D8A85F] group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
}
