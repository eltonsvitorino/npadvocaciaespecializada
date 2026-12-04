"use client";

import React from "react";
import { ShieldCheck, HeartHandshake, Eye, Award, Clock, Sparkles } from "lucide-react";

export default function WhyChooseUs() {
  const differentials = [
    {
      icon: ShieldCheck,
      title: "Defesa Integrada & Estratégica",
      desc: "Visão 360° que conecta as decisões da Vara de Família aos desdobramentos da DEPCA, Lei Maria da Penha e Conselhos Tutelares, impedindo que seu processo seja pego de surpresa.",
    },
    {
      icon: HeartHandshake,
      title: "Atendimento Empático e Humanizado",
      desc: "Você não é apenas um número de processo. Aqui você encontra acolhimento verdadeiro, escuta atenta e respeito absoluto à história da sua família.",
    },
    {
      icon: Award,
      title: "Autoridade Institucional Comprovada",
      desc: "Conselheira no CEDCA/AM, Vice-Presidente da Comissão OAB vai à Escola e Professora Universitária. Experiência de quem constrói e ensina o Direito.",
    },
    {
      icon: Clock,
      title: "Celeridade em Situações de Urgência",
      desc: "Em casos de risco à criança, violência doméstica (Lei Maria da Penha) ou medidas protetivas e cautelares urgentes, o tempo é crucial. Agimos com velocidade e precisão técnica.",
    },
    {
      icon: Eye,
      title: "Foco Total no Melhor Interesse do Menor",
      desc: "Todas as estratégias processuais são desenhadas para garantir a segurança física, mental e o pleno desenvolvimento saudável da criança.",
    },
    {
      icon: Sparkles,
      title: "Sigilo e Confidencialidade Rigorosa",
      desc: "Garantia total de discrição e proteção das informações e da imagem da sua família, respeitando o segredo de justiça de cada causa.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#FAF6FD]/60 relative border-y border-[#48236B]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#48236B]/15 text-[#48236B] text-xs font-bold uppercase tracking-wider shadow-xs">
            <Award className="w-3.5 h-3.5 text-[#C6934B]" />
            <span>Por que escolher o nosso escritório</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#26113B] leading-tight">
            Diferenciais que garantem <span className="bg-gradient-gold-text">segurança e tranquilidade</span>
          </h2>

          <p className="text-base sm:text-lg text-[#5C5565] leading-relaxed">
            A união entre o rigor técnico do Direito de Família e a experiência prática de proteção infantil no Amazonas.
          </p>
        </div>

        {/* 6 Grid Differentials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 border border-[#48236B]/10 hover:border-[#C6934B]/40 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#FAF6FD] border border-[#48236B]/10 flex items-center justify-center text-[#48236B] mb-5 group-hover:bg-[#48236B] group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6 text-[#C6934B] group-hover:text-[#D8A85F] transition-colors" />
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#26113B] mb-2 group-hover:text-[#48236B] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5C5565] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
