"use client";

import React from "react";
import { Heart, Sparkles, Shield, Users, Compass, Check } from "lucide-react";
import { SITE_CONFIG } from "../constants/links";

export default function HumanManifesto() {
  const principles = [
    {
      icon: Heart,
      title: "Maternidade e Fé",
      subtitle: "Antes de ser advogada, sou mãe de dois filhos.",
      description:
        "Minha vivência materna e minha fé guiam cada petição que redijo. Compreendo a dor, o medo e a angústia de quem busca proteger seus filhos, porque sinto no coração a mesma responsabilidade.",
      badge: "Humana antes de tudo",
    },
    {
      icon: Shield,
      title: "Proteção além do papel",
      subtitle: "Não vejo processos. Vejo famílias que precisam de proteção.",
      description:
        "Desde 2016, atuo estrategicamente em casos onde o que está em jogo é o futuro e a integridade de uma criança. Cada linha de defesa é pensada para resguardar a infância.",
      badge: "Defesa Integrada",
    },
    {
      icon: Users,
      title: "Equilíbrio & Convivência Saudável",
      subtitle: "Acredito que toda criança precisa tanto do pai quanto da mãe.",
      description:
        "O bem-estar do menor é o centro de tudo. Mas quando o respeito falha, quando surgem a negligência, a alienação ou o perigo, é onde entro com rigor técnico e firmeza jurídica intransigente.",
      badge: "Foco no Menor",
    },
    {
      icon: Compass,
      title: "Presença onde a luta acontece",
      subtitle: "Conheço de perto onde a Família encontra o Criminal.",
      description:
        "Como Conselheira no CEDCA/AM e atuante na OAB, estou na linha de frente das delegacias especializadas (DEPCA), varas de família e conselhos de proteção infantojuvenil.",
      badge: "CEDCA & OAB/AM",
    },
  ];

  return (
    <section id="manifesto" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Subtle Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#48236B_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF6FD] border border-[#48236B]/15 text-[#48236B] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#C6934B]" />
            <span>Valores & Conexão</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#26113B] leading-tight">
            &ldquo;Advogada de família, <span className="bg-gradient-gold-text">humana</span> antes de qualquer título.&rdquo;
          </h2>
          
          <p className="text-base sm:text-lg text-[#5C5565] leading-relaxed">
            O Direito de Família e a Proteção da Criança não admitem frieza burocrática. Conheça os pilares éticos e humanos que sustentam a prática da Dra. Natacha Pequeno.
          </p>
        </div>

        {/* 4 Manifest Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {principles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative bg-[#FDFCFB] hover:bg-white rounded-3xl p-8 border border-[#48236B]/10 hover:border-[#C6934B]/40 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top Row */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#FAF6FD] to-[#F4ECF9] border border-[#48236B]/15 flex items-center justify-center text-[#48236B] group-hover:scale-105 group-hover:bg-[#48236B] group-hover:text-white transition-all duration-300 shadow-xs">
                      <Icon className="w-7 h-7 text-[#C6934B] group-hover:text-[#D8A85F] transition-colors" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FAF6FD] border border-[#48236B]/10 text-[#48236B]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#26113B] mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base font-semibold text-[#C6934B] mb-3">
                    {item.subtitle}
                  </p>

                  <p className="text-sm text-[#5C5565] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Border Accent */}
                <div className="mt-6 pt-4 border-t border-[#48236B]/5 flex items-center gap-2 text-xs font-medium text-[#48236B]">
                  <Check className="w-4 h-4 text-[#C6934B]" />
                  <span>Compromisso integral em cada processo</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Featured Big Quote Banner */}
        <div className="mt-14 relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#48236B] via-[#361752] to-[#26113B] text-white p-8 sm:p-12 shadow-2xl border border-[#C6934B]/40">
          
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            <div className="w-12 h-1 bg-[#D8A85F] mx-auto rounded-full" />
            
            <p className="font-serif text-xl sm:text-2xl md:text-3xl italic leading-relaxed text-white/95">
              &ldquo;Quando o amor falha e a negligência aparece, é exatamente onde eu entro com a força da lei e a sensibilidade de quem defende a infância com a própria alma.&rdquo;
            </p>
            
            <div className="pt-2">
              <p className="font-bold text-base text-[#D8A85F]">Dra. Natacha Pequeno</p>
              <p className="text-xs text-white/70">Conselheira CEDCA/AM • Advogada de Família, DEPCA e Lei Maria da Penha</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
