"use client";

import React from "react";
import Image from "next/image";
import { Award, BookOpen, ShieldCheck, CheckCircle, Scale, GraduationCap, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG, getPracticeYears } from "../constants/links";

export default function About() {
  const practiceYears = getPracticeYears();
  const credentials = [
    {
      title: "Conselheira Estadual no CEDCA/AM",
      desc: "Atuação direta na formulação e fiscalização de políticas públicas e defesa irrestrita dos direitos da criança e do adolescente no Estado do Amazonas.",
    },
    {
      title: "Vice-Presidente 'OAB vai à Escola'",
      desc: "Liderança em projetos institucionais da OAB/AM, promovendo cidadania, direitos fundamentais e prevenção à violência no ambiente escolar.",
    },
    {
      title: "Professora Universitária",
      desc: "Docência acadêmica formando novas gerações de juristas, com constante atualização dogmática e pesquisa jurisprudencial aprofundada.",
    },
    {
      title: "Especialista em Defesa na DEPCA e Lei Maria da Penha",
      desc: "Experiência prática na condução de inquéritos, medidas protetivas e processos criminais perante a DEPCA e os Juizados de Violência Doméstica, com atuação ética tanto para mulheres quanto para homens.",
    },
  ];

  return (
    <section id="sobre" className="py-20 md:py-28 bg-[#FAF6FD]/40 relative border-t border-[#48236B]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Framing and Official Credentials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative mx-auto max-w-[380px] lg:max-w-none">
              
              {/* Back Card Decoration */}
              <div className="absolute -top-4 -left-4 w-full h-full bg-[#48236B]/10 rounded-3xl -rotate-2" />
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-[#C6934B]/15 rounded-3xl rotate-2" />

              {/* Main Photo Card */}
              <div className="relative bg-white p-3 rounded-3xl shadow-xl border border-[#48236B]/10 overflow-hidden">
                <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden">
                  <Image
                    src="/natacha2.webp"
                    alt="Dra. Natacha Pequeno - Perfil Profissional"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                
                <div className="p-4 text-center bg-gradient-to-b from-white to-[#FAF6FD] rounded-xl mt-3 border border-[#48236B]/5">
                  <h3 className="font-serif text-lg font-bold text-[#26113B]">Dra. Natacha Pequeno</h3>
                  <p className="text-xs font-semibold text-[#C6934B] tracking-wider uppercase mt-0.5">
                    OAB/AM • Advocacia Especializada
                  </p>
                  <p className="text-xs text-[#847D8E] mt-1 flex items-center justify-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#48236B]" />
                    <span>Manaus/AM • Atendimento Nacional Online</span>
                  </p>
                </div>
              </div>

            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4 max-w-[380px] lg:max-w-none mx-auto">
              <div className="p-4 rounded-2xl bg-white border border-[#48236B]/10 shadow-xs text-center">
                <p className="font-serif text-3xl font-bold text-[#48236B]">+<span suppressHydrationWarning>{practiceYears}</span></p>
                <p className="text-xs font-semibold text-[#5C5565] mt-1">Anos de Advocacia</p>
                <p className="text-[10px] text-[#847D8E]">Desde 2016</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#48236B]/10 shadow-xs text-center">
                <p className="font-serif text-3xl font-bold text-[#C6934B]">100%</p>
                <p className="text-xs font-semibold text-[#5C5565] mt-1">Foco na Infância</p>
                <p className="text-[10px] text-[#847D8E]">e Direito de Família</p>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Track Record */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF6FD] border border-[#48236B]/15 text-[#48236B] text-xs font-bold uppercase tracking-wider">
              <Scale className="w-3.5 h-3.5 text-[#C6934B]" />
              <span>Trajetória & Autoridade</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#26113B] leading-tight">
              Uma advocacia pautada na <span className="bg-gradient-gold-text">excelência técnica</span> e na proteção intransigente da família.
            </h2>

            <p className="text-base text-[#5C5565] leading-relaxed">
              Com mais de <strong><span suppressHydrationWarning>{practiceYears}</span> anos de prática jurídica contínua</strong> desde 2016, a <strong>Dra. Natacha Pequeno</strong> construiu sua trajetória na intersecção entre o <strong>Direito de Família</strong>, a <strong>Proteção Criminal Infantojuvenil (DEPCA)</strong> e a <strong>Lei Maria da Penha</strong>.
            </p>

            <p className="text-base text-[#5C5565] leading-relaxed">
              Na prática forense de alta complexidade, a proteção da criança e da família caminham juntas: onde há um menor em situação de risco, frequentemente a mãe também está vulnerável — e quando a mãe precisa de amparo, a segurança da criança também está em jogo. Da mesma forma, atuamos com rigor técnico e ética tanto na assistência a mulheres quanto na defesa especializada de homens em procedimentos da <strong>Lei Maria da Penha</strong> e da <strong>DEPCA</strong>.
            </p>

            {/* Qualifications List */}
            <div className="space-y-4 pt-2">
              {credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-[#48236B]/10 hover:border-[#C6934B]/30 transition-all duration-200 shadow-xs"
                >
                  <div className="p-2 rounded-xl bg-[#FAF6FD] text-[#48236B] shrink-0 mt-0.5">
                    <CheckCircle className="w-5 h-5 text-[#C6934B]" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#26113B]">{cred.title}</h3>
                    <p className="text-xs sm:text-sm text-[#5C5565] mt-0.5 leading-normal">{cred.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA directly to WhatsApp */}
            <div className="pt-4">
              <a
                href={SITE_CONFIG.getWhatsAppUrl(
                  "Olá, Dra. Natacha Pequeno! Gostaria de agendar uma consulta para entender a melhor estratégia para meu caso de família/proteção."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#48236B] hover:bg-[#361752] text-white px-7 py-3.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 border border-[#C6934B]/30"
              >
                <MessageCircle className="w-4 h-4 text-[#D8A85F]" />
                <span>Agendar Consulta com a Dra. Natacha</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
