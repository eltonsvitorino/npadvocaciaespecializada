"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Menu, X, Phone, Shield } from "lucide-react";
import { SITE_CONFIG } from "../constants/links";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#inicio" },
    { name: "Sobre a Dra. Natacha", href: "#sobre" },
    { name: "Áreas de Atuação", href: "#atuacao" },
    { name: "Valores & Defesa", href: "#manifesto" },
    { name: "Dúvidas Frequentes", href: "#faq" },
    { name: "Contato", href: "#contato" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#48236b]/10 py-3"
          : "bg-white/80 backdrop-blur-xs py-4 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="#inicio" className="flex items-center gap-3 group">
            <div className="relative h-12 w-36 sm:h-14 sm:w-44 flex items-center">
              <Image
                src="/logo-natacha.webp"
                alt="Dra. Natacha Pequeno Advocacia"
                fill
                priority
                className="object-contain object-left group-hover:opacity-95 transition-opacity"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[14px] font-medium text-[#48236B] hover:text-[#C6934B] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#C6934B] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={SITE_CONFIG.getWhatsAppUrl(
                "Olá, Dra. Natacha Pequeno! Acessei seu site e gostaria de agendar uma consulta."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#48236B] hover:bg-[#361752] text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300 border border-[#C6934B]/30 hover:border-[#C6934B] group"
            >
              <MessageCircle className="w-4 h-4 text-[#D8A85F] group-hover:scale-110 transition-transform" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg text-[#48236B] hover:bg-[#f4ecf9] lg:hidden transition-colors"
            aria-label="Abrir menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 pb-4 border-t border-[#ece7e0] bg-white rounded-2xl shadow-xl px-4 flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-medium text-[#361752] hover:text-[#C6934B] py-2 px-3 rounded-lg hover:bg-[#faf6fd] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 border-t border-[#ece7e0]">
              <a
                href={SITE_CONFIG.getWhatsAppUrl(
                  "Olá, Dra. Natacha Pequeno! Acessei seu site e gostaria de agendar uma consulta."
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-[#48236B] text-white py-3 rounded-xl font-semibold text-sm shadow-md"
              >
                <MessageCircle className="w-4 h-4 text-[#D8A85F]" />
                <span>Atendimento WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
