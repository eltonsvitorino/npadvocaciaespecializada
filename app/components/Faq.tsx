"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "../constants/links";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Como funciona a atuação do escritório em casos da Lei Maria da Penha?",
      answer:
        "Atuamos de forma técnica, ética e estratégica em casos de alta complexidade envolvendo a Lei Maria da Penha, atendendo tanto mulheres (na busca por assistência jurídica e medidas protetivas de urgência para resguardar sua integridade e a dos filhos) quanto homens (com defesa técnica especializada em acusações ou medidas protetivas, garantindo o contraditório e a preservação dos vínculos familiares).",
    },
    {
      question: "Qual é a relação entre a Lei Maria da Penha e a atuação na DEPCA?",
      answer:
        "Na prática, a proteção da criança e da família caminham juntas. Onde há uma criança em situação de vulnerabilidade, frequentemente a mãe também está exposta a violência ou risco — e quando a mãe precisa de amparo, a proteção infantil também está em jogo. Por isso, integramos a atuação na DEPCA com a expertise na Lei Maria da Penha e nas Varas de Família para uma defesa completa.",
    },
    {
      question: "O que fazer se desconfiar que meu filho está sofrendo negligência ou violência?",
      answer:
        "A segurança da criança é prioridade absoluta. É fundamental buscar orientação jurídica imediata antes de tomar qualquer atitude impulsiva. Analisamos os indícios e, se necessário, acionamos medidas protetivas urgentes perante o Judiciário e a DEPCA (Delegacia Especializada em Proteção à Criança e ao Adolescente) para salvaguardar o menor.",
    },
    {
      question: "Como funciona a atuação perante a DEPCA?",
      answer:
        "A DEPCA é a delegacia da Polícia Civil especializada na investigação de crimes contra crianças e adolescentes. Atuamos tanto no acompanhamento de denúncias e oitivas para garantir a proteção integral do infante (assistência à acusação), quanto na defesa técnica em casos de acusações infundadas oriundas de litígios familiares graves.",
    },
    {
      question: "É possível mudar a guarda compartilhada para guarda unilateral?",
      answer:
        "Sim. Embora a guarda compartilhada seja a regra geral na legislação brasileira, ela pode ser revertida para guarda unilateral judicialmente quando comprovado que um dos genitores não possui condições de exercer os cuidados, quando há histórico de abusos, alienação parental grave ou risco à integridade física/emocional da criança.",
    },
    {
      question: "Como é calculado o valor da pensão alimentícia e o que fazer se houver atraso?",
      answer:
        "O valor é fixado com base no binômio necessidade da criança x possibilidade financeira do pagador (além da razoabilidade). Em caso de inadimplência, mesmo de uma única parcela, é possível promover a Ação de Execução de Alimentos sob rito de prisão civil (1 a 3 meses) ou penhora de bens, contas bancárias e FGTS.",
    },
    {
      question: "A Dra. Natacha atende apenas em Manaus ou em todo o Brasil?",
      answer:
        "O escritório realiza atendimentos presenciais em Manaus/AM e atende clientes em todo o Brasil e brasileiros no exterior por meio de videoconferência segura, com processos 100% digitais no PJ-e.",
    },
    {
      question: "Como agendar uma consulta inicial com a Dra. Natacha Pequeno?",
      answer:
        "Basta clicar no botão de WhatsApp aqui no site. Nossa equipe fará a triagem inicial e agendará a consulta com a Dra. Natacha para a análise aprofundada do seu caso.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#FAF6FD]/50 relative border-t border-[#48236B]/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#48236B]/15 text-[#48236B] text-xs font-bold uppercase tracking-wider shadow-xs">
            <HelpCircle className="w-3.5 h-3.5 text-[#C6934B]" />
            <span>Tire suas Dúvidas</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#26113B] leading-tight">
            Perguntas <span className="bg-gradient-gold-text">Frequentes</span>
          </h2>

          <p className="text-base text-[#5C5565] leading-relaxed">
            Respostas claras para as dúvidas mais comuns sobre Direito de Família, Proteção da Criança (DEPCA) e Lei Maria da Penha.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#48236B]/10 hover:border-[#C6934B]/30 shadow-xs transition-all duration-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left gap-4 focus:outline-hidden"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-base sm:text-lg font-bold text-[#26113B]">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? "bg-[#48236B] text-white rotate-180" : "bg-[#FAF6FD] text-[#48236B]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 pt-0 text-sm sm:text-base text-[#5C5565] leading-relaxed border-t border-[#48236B]/5 mt-1 pt-4 animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Box if not answered */}
        <div className="mt-12 text-center p-8 rounded-3xl bg-white border border-[#48236B]/10 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h4 className="font-serif text-lg font-bold text-[#26113B]">Sua dúvida não está listada aqui?</h4>
            <p className="text-xs sm:text-sm text-[#5C5565] mt-1">
              Fale diretamente com nossa equipe no WhatsApp para um esclarecimento individual.
            </p>
          </div>
          <a
            href={SITE_CONFIG.getWhatsAppUrl(
              "Olá, Dra. Natacha Pequeno! Tenho uma dúvida específica e gostaria de orientações."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-[#FAF6FD] hover:bg-[#48236B] text-[#48236B] hover:text-white px-6 py-3 rounded-xl text-xs sm:text-sm font-bold border border-[#48236B]/20 transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4 text-[#C6934B]" />
            <span>Tirar Dúvida no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
