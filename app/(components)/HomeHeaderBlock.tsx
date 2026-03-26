"use client";

import React, { useState, useEffect, useRef, FormEvent } from "react";
import Image from "next/image";

const HomeHeaderBlock: React.FC = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const [activeLink, setActiveLink] = useState<HTMLElement | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const updateIndicator = (link: HTMLElement, show: boolean = true) => {
    if (!indicatorRef.current || !navRef.current) return;

    const left = link.offsetLeft;
    const width = link.offsetWidth;

    indicatorRef.current.style.left = `${left}px`;
    indicatorRef.current.style.width = `${width}px`;
    indicatorRef.current.style.opacity = show ? "1" : "0";
  };

  const handleLinkMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    const link = e.currentTarget;
    setActiveLink(link);
    updateIndicator(link, true);
  };

  const handleLinkMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const link = e.currentTarget;
    if (activeLink === link) {
      hoverTimeoutRef.current = setTimeout(() => {
        updateIndicator(link, false);
        setActiveLink(null);
      }, 150);
    }
  };

  const handleNavMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      if (indicatorRef.current) indicatorRef.current.style.opacity = "0";
      setActiveLink(null);
    }, 150);
  };

  useEffect(() => {
    const handleResize = () => {
      if (activeLink) updateIndicator(activeLink, true);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeLink]);

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log({ name, phone, email, agreed });
  };

  return (
    <header className="relative w-full min-h-screen bg-[#2e2f44] text-white">
      <div className="relative z-10 w-full bg-white">
        <div className="flex h-[97px] w-full items-center justify-between px-12 md:px-20 lg:px-70">
          <div className="flex items-center gap-10">
            <div className="flex items-center">
              <img
                src="/assets/icons/logo.png"
                alt="Окна Хаус"
                className="h-16 w-full object-contain"
              />
            </div>
            <nav
              ref={navRef}
              className="hidden lg:flex h-full items-center text-md font-semibold text-gray-700 relative"
              onMouseLeave={handleNavMouseLeave}
            >
              {["Услуги", "Продукция", "О компании", "Портфолио", "Вопрос-ответ", "Контакты"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="nav-link h-full min-h-[100px] px-4 flex items-center hover:text-orange-500 transition-colors duration-300"
                    onMouseEnter={handleLinkMouseEnter}
                    onMouseLeave={handleLinkMouseLeave}
                    onClick={(e) => e.preventDefault()}
                  >
                    {item}
                  </a>
                )
              )}
              <div
                ref={indicatorRef}
                className="absolute top-0 h-1 bg-orange-500 transition-all duration-300 ease-in-out opacity-0"
              />
            </nav>
          </div>
          <div className="hidden lg:flex items-center gap-3">
            <button className="h-[48px] px-5 cursor-pointer rounded bg-[#EF7F04] text-sm font-semibold text-white hover:bg-[#d96b00] active:bg-[#c25a00] active:scale-[0.98] transition-all duration-300 ease-in-out flex items-center gap-2">
              <img src="/assets/icons/topbar_btn2.svg" alt="" className="h-5 w-5" />
              Заявка на замер
            </button>
            <button className="h-[48px] px-5 cursor-pointer rounded bg-[#3B3A63] text-sm font-semibold text-white hover:bg-[#2f2e50] active:bg-[#24233d] active:scale-[0.98] transition-all duration-300 ease-in-out flex items-center gap-2">
              <img src="/assets/icons/topbar_btn2.svg" alt="" className="h-5 w-5" />
              Заказать расчет
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-orange-400 text-3xl mb-4 my-16 font-bold">Окна Хаус –</p>
            <h1 className="text-4xl font-[50] leading-tight mb-12 my-0">
              Профессиональный подход<br />
              к остеклению
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center gap-4">
                <img src="/assets/icons/prof_ico1.svg" alt="" className="h-16 w-16" />
                <div className="text-sm text-gray-300 whitespace-pre-line">
                  Современные окна
                  и балконные конструкции
                  по доступным ценам
                </div>
              </div>
              <div className="flex flex-col items-center text-center gap-4">
                <img src="/assets/icons/prof_ico2.svg" alt="" className="h-16 w-16" />
                <div className="text-sm text-gray-300 whitespace-pre-line">
                  Квалифицированный
                  подход к решению задач
                  любой сложности
                </div>
              </div>
              <div className="flex flex-col items-center text-center gap-4">
                <img src="/assets/icons/prof_ico3.svg" alt="" className="h-16 w-16" />
                <div className="text-sm text-gray-300 whitespace-pre-line">
                  Гарантия
                  высочайшего качества
                  нашей продукции
                </div>
              </div>
            </div>
          </div>

          {/* Form card */}
          <div className="relative bg-white text-gray-900 rounded-xl p-8 shadow-xl max-w-md w-full min-h-[450px]">
            <h2 className="text-xl font-semibold mb-6 text-center">Вызвать замерщика на дом</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Представьтесь, пожалуйста"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded bg-gray-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-200 font-normal"
                required
              />
              <input
                type="tel"
                placeholder="Номер телефона"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded bg-gray-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-200 font-normal"
                required
              />
              <input
                type="email"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded bg-gray-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-200 font-normal"
                required
              />
              <label className="flex items-start gap-3 text-xs text-gray-600 cursor-pointer hover:text-gray-800 transition-colors duration-200 font-normal">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="absolute -translate-y-5 appearance-none w-8 h-8 rounded bg-gray-200 cursor-pointer hover:bg-gray-300 mt-5 mb-0
                    checked:bg-gray-200 transition-all duration-200 relative checked:after:content-[''] checked:after:absolute
                    checked:after:bg-[url('/assets/icons/check.svg')] checked:after:bg-contain checked:after:bg-no-repeat checked:after:w-8
                    checked:after:h-12 checked:after:-top-2 checked:after:-right-1"
                  required
                />
                <span className="flex-1 whitespace-pre-line">
                  Согласен на обработку персональных данных
                  в соответствии с{" "}
                  <a href="#" className="text-[#4B67AF] underline hover:text-[#3a5299] transition-colors duration-200">
                    политикой конфиденциальности
                  </a>
                </span>
              </label>
              <button
                type="submit"
                className="block mx-auto rounded bg-[#EF7F04] cursor-pointer py-4 text-base font-semibold text-white hover:bg-[#d96b00] active:bg-[#c25a00] active:scale-[0.98] transition-all duration-300 ease-in-out w-3/4"
              >
                Отправить заявку
              </button>
            </form>
            <div className="pointer-events-none absolute -bottom-12 -translate-y-4 scale-160">
              <img src="/assets/measure_tape.svg" alt="" className="min-w-[190px] h-auto max-h-32 object-cover rounded-b-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-[#2e2f44]">
        <img src="/assets/bg.png" alt="" className="w-full h-full object-cover mix-blend-multiply opacity-70" />
      </div>
      <div className="absolute inset-0 bg-black/40"></div>
    </header>
  );
};

export default HomeHeaderBlock;