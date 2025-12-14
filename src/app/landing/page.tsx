"use client";

import { useState } from "react";
import { Sparkles, ArrowRight, Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-5xl mx-auto text-center">
          {/* Logo/Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg mb-8 border-2 border-pink-200">
            <Sparkles className="w-5 h-5 text-purple-500" />
            <span className="text-sm font-semibold text-gray-700">Tecnologia de IA Avançada</span>
          </div>

          {/* Nome Principal */}
          <h1 className="text-6xl md:text-8xl font-black mb-4">
            <span className="bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 bg-clip-text text-transparent animate-gradient">
              Bellaráh
            </span>
          </h1>

          {/* Descrição do Nome */}
          <p className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            New Look
          </p>

          {/* Slogan */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 font-medium">
            Traga sua Expectativa para sua Realidade
          </p>

          {/* Proposta de Valor */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-pink-200 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Já imaginou experimentar <span className="text-pink-500">qualquer roupa</span> sem sair de casa?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Com Bellaráh, você tira uma foto, escolhe a roupa dos seus sonhos e nossa IA mostra 
              <span className="font-bold text-purple-600"> exatamente como ficará em você</span>. 
              Sem arrependimentos, sem devoluções, sem perder tempo.
            </p>

            {/* Benefícios */}
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-2xl border-2 border-pink-200">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Check className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Economize Tempo</h3>
                <p className="text-sm text-gray-600">Experimente dezenas de looks em minutos</p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border-2 border-purple-200">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Check className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Compre com Certeza</h3>
                <p className="text-sm text-gray-600">Veja antes de comprar, zero arrependimentos</p>
              </div>

              <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-2xl border-2 border-pink-200">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Check className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">100% Seguro</h3>
                <p className="text-sm text-gray-600">Suas fotos são privadas e protegidas</p>
              </div>
            </div>

            {/* CTA Principal */}
            <Button
              onClick={() => router.push("/quiz")}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white text-xl font-bold px-12 py-8 rounded-full shadow-2xl transform transition-all duration-300 hover:scale-105"
            >
              Descobrir Meu Estilo Perfeito
              <ArrowRight className={`w-6 h-6 ml-3 transition-transform duration-300 ${isHovered ? 'translate-x-2' : ''}`} />
            </Button>
            <p className="text-sm text-gray-500 mt-4">✨ Leva apenas 30 segundos</p>
          </div>

          {/* Social Proof */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 border-2 border-white" />
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-700">+10.000 usuárias felizes</span>
            </div>

            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-sm font-semibold text-gray-700 ml-2">4.9/5 avaliação</span>
            </div>
          </div>

          {/* Depoimentos */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-pink-200">
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"Incrível! Economizei horas de provador e ainda comprei as peças certas."</p>
              <p className="text-sm font-semibold text-gray-800">- Maria Silva, SP</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-purple-200">
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"Nunca mais compro roupa sem testar no Bellaráh primeiro!"</p>
              <p className="text-sm font-semibold text-gray-800">- Ana Costa, RJ</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-pink-200">
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"A tecnologia é impressionante! Parece mágica, mas é real."</p>
              <p className="text-sm font-semibold text-gray-800">- Juliana Mendes, MG</p>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="bg-white/80 backdrop-blur-sm py-16 border-y-2 border-pink-200">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800">
            Como Funciona?
          </h2>

          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                <span className="text-3xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Tire uma Foto</h3>
              <p className="text-gray-600">Envie uma foto sua de corpo inteiro com boa iluminação</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                <span className="text-3xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Escolha a Roupa</h3>
              <p className="text-gray-600">Selecione qualquer peça de roupa que você queira experimentar</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                <span className="text-3xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Veja o Resultado</h3>
              <p className="text-gray-600">Nossa IA mostra como a roupa fica em você em segundos!</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={() => router.push("/quiz")}
              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white text-lg font-bold px-10 py-6 rounded-full shadow-xl"
            >
              Começar Agora
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-600">
        <p className="font-semibold text-gray-800 mb-2">Bellaráh - New Look</p>
        <p className="text-sm">Traga sua Expectativa para sua Realidade</p>
        <p className="text-xs mt-4 text-gray-500">© 2024 Bellaráh. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
