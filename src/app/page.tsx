"use client";

import { useState, useRef } from "react";
import { Sparkles, ShoppingBag, Camera, Upload, Share2, CreditCard, Zap, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function NewLookApp() {
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [clothingPhoto, setClothingPhoto] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [credits, setCredits] = useState(0);

  const userPhotoRef = useRef<HTMLInputElement>(null);
  const clothingPhotoRef = useRef<HTMLInputElement>(null);

  // Handler para upload da foto do usuário (Minha Galeria)
  const handleUserPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handler para upload da roupa (Escolher Look)
  const handleClothingUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setClothingPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Gerar New Look com IA
  const handleGenerateNewLook = () => {
    if (!userPhoto || !clothingPhoto) {
      alert("⚠️ Por favor, adicione sua foto e escolha uma roupa primeiro!");
      return;
    }
    
    // Simulação de processamento IA
    setTimeout(() => {
      setAiResult(clothingPhoto); // Simula resultado da IA
      alert("✨ New Look gerado com sucesso!");
    }, 1500);
  };

  // Redirecionar para Shopee
  const handleGoToShopee = () => {
    window.open("https://shopee.com.br", "_blank");
  };

  // Compartilhar resultado
  const handleShare = () => {
    if (!aiResult) {
      alert("⚠️ Gere seu New Look primeiro!");
      return;
    }
    alert("📱 Compartilhamento em desenvolvimento! Em breve nas redes sociais.");
  };

  // Processar pagamento
  const handlePayment = (method: "pix" | "card") => {
    alert(`💳 Processando pagamento via ${method === "pix" ? "PIX" : "Cartão de Crédito"}...`);
    setTimeout(() => {
      setCredits(prev => prev + 10);
      setShowPayment(false);
      alert("✅ Pagamento confirmado! 10 créditos adicionados.");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">
      {/* Header com Logo */}
      <header className="border-b border-[#00FF6E]/20 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00FF6E] to-[#00CC55] flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-black" />
              </div>
              <h1 className="text-4xl font-bold">
                <span className="bg-gradient-to-r from-[#00FF6E] to-white bg-clip-text text-transparent">
                  New Look
                </span>
              </h1>
            </div>
            
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1A1A] border border-[#00FF6E]/30">
              <Zap className="w-5 h-5 text-[#00FF6E]" />
              <span className="font-semibold">{credits} Créditos</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Título Principal */}
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4">
              Traga a Expectativa para
              <br />
              <span className="bg-gradient-to-r from-[#00FF6E] to-[#00CC55] bg-clip-text text-transparent">
                sua Realidade
              </span>
            </h2>
            <p className="text-xl text-gray-400">
              Veja como as roupas ficam em você antes de comprar
            </p>
          </div>

          {/* Grid de Visualizadores */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* Visualizador 1: Minha Galeria */}
            <Card className="bg-[#1A1A1A] border-[#00FF6E]/20 p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Camera className="w-6 h-6 text-[#00FF6E]" />
                Minha Galeria
              </h3>
              
              <div className="aspect-[3/4] bg-[#0D0D0D] rounded-xl border-2 border-dashed border-[#00FF6E]/30 flex items-center justify-center mb-4 overflow-hidden">
                {userPhoto ? (
                  <img src={userPhoto} alt="Sua foto" className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <div className="text-center">
                    <Upload className="w-12 h-12 text-[#00FF6E] mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Adicione sua foto</p>
                  </div>
                )}
              </div>

              <Button
                onClick={() => userPhotoRef.current?.click()}
                className="w-full bg-gradient-to-r from-[#00FF6E] to-[#00CC55] hover:opacity-90 text-black font-bold rounded-full py-6 transition-all duration-300 hover:scale-105"
              >
                <Camera className="w-5 h-5 mr-2" />
                Minha Galeria
              </Button>
              <input
                ref={userPhotoRef}
                type="file"
                accept="image/*"
                onChange={handleUserPhotoUpload}
                className="hidden"
              />
            </Card>

            {/* Visualizador 2: Escolher Look */}
            <Card className="bg-[#1A1A1A] border-[#00FF6E]/20 p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <ShoppingBag className="w-6 h-6 text-[#00FF6E]" />
                Escolher Look
              </h3>
              
              <div className="aspect-[3/4] bg-[#0D0D0D] rounded-xl border-2 border-dashed border-[#00FF6E]/30 flex items-center justify-center mb-4 overflow-hidden">
                {clothingPhoto ? (
                  <img src={clothingPhoto} alt="Roupa escolhida" className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <div className="text-center">
                    <ImageIcon className="w-12 h-12 text-[#00FF6E] mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Escolha uma roupa</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Button
                  onClick={handleGoToShopee}
                  variant="outline"
                  className="w-full border-[#00FF6E] text-[#00FF6E] hover:bg-[#00FF6E]/10 font-bold rounded-full py-6 transition-all duration-300 hover:scale-105"
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Ir para Shopee
                </Button>
                
                <Button
                  onClick={() => clothingPhotoRef.current?.click()}
                  variant="outline"
                  className="w-full border-[#00FF6E]/50 text-white hover:bg-[#00FF6E]/10 rounded-full"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  Ou enviar foto
                </Button>
                <input
                  ref={clothingPhotoRef}
                  type="file"
                  accept="image/*"
                  onChange={handleClothingUpload}
                  className="hidden"
                />
              </div>
            </Card>

            {/* Visualizador 3: New Look (Resultado IA) */}
            <Card className="bg-[#1A1A1A] border-[#00FF6E]/20 p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[#00FF6E]" />
                New Look
              </h3>
              
              <div className="aspect-[3/4] bg-gradient-to-br from-[#0D0D0D] to-[#1A1A1A] rounded-xl border-2 border-[#00FF6E]/30 flex items-center justify-center mb-4 overflow-hidden">
                {aiResult ? (
                  <img src={aiResult} alt="Resultado IA" className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <div className="text-center">
                    <Sparkles className="w-12 h-12 text-[#00FF6E] mx-auto mb-2 animate-pulse" />
                    <p className="text-sm text-gray-400">Resultado da IA</p>
                  </div>
                )}
              </div>

              <Button
                onClick={handleGenerateNewLook}
                disabled={!userPhoto || !clothingPhoto}
                className="w-full bg-gradient-to-r from-[#00FF6E] to-[#00CC55] hover:opacity-90 text-black font-bold rounded-full py-6 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Gerar New Look
              </Button>
            </Card>
          </div>

          {/* Botões de Ação */}
          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <Button
              onClick={handleGoToShopee}
              disabled={!aiResult}
              className="bg-[#00FF6E] hover:bg-[#00CC55] text-black font-bold rounded-full py-6 transition-all duration-300 hover:scale-105 disabled:opacity-50"
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Conquistar New Look
            </Button>

            <Button
              onClick={handleShare}
              disabled={!aiResult}
              variant="outline"
              className="border-[#00FF6E] text-[#00FF6E] hover:bg-[#00FF6E]/10 font-bold rounded-full py-6 transition-all duration-300 hover:scale-105 disabled:opacity-50"
            >
              <Share2 className="w-5 h-5 mr-2" />
              Compartilhar
            </Button>

            <Button
              onClick={() => setShowPayment(true)}
              variant="outline"
              className="border-[#00FF6E] text-[#00FF6E] hover:bg-[#00FF6E]/10 font-bold rounded-full py-6 transition-all duration-300 hover:scale-105"
            >
              <CreditCard className="w-5 h-5 mr-2" />
              Flechs (Créditos)
            </Button>
          </div>
        </div>
      </main>

      {/* Modal de Pagamento */}
      {showPayment && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="bg-[#1A1A1A] border-[#00FF6E]/20 p-8 max-w-md w-full">
            <h3 className="text-3xl font-bold mb-6 text-center">
              <span className="bg-gradient-to-r from-[#00FF6E] to-white bg-clip-text text-transparent">
                Adquirir Flechs
              </span>
            </h3>
            
            <div className="space-y-4 mb-8">
              <div className="bg-[#0D0D0D] rounded-xl p-6 border border-[#00FF6E]/30 text-center">
                <Zap className="w-12 h-12 text-[#00FF6E] mx-auto mb-3" />
                <p className="text-4xl font-bold text-[#00FF6E] mb-2">10 Créditos</p>
                <p className="text-2xl font-bold">R$ 9,90</p>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                onClick={() => handlePayment("pix")}
                className="w-full bg-gradient-to-r from-[#00FF6E] to-[#00CC55] hover:opacity-90 text-black font-bold rounded-full py-6 text-lg transition-all duration-300 hover:scale-105"
              >
                <Zap className="w-5 h-5 mr-2" />
                Pagar com PIX
              </Button>

              <Button
                onClick={() => handlePayment("card")}
                className="w-full bg-[#00FF6E] hover:bg-[#00CC55] text-black font-bold rounded-full py-6 text-lg transition-all duration-300 hover:scale-105"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Pagar com Cartão
              </Button>

              <Button
                onClick={() => setShowPayment(false)}
                variant="outline"
                className="w-full border-[#00FF6E]/40 hover:bg-[#00FF6E]/10 rounded-full"
              >
                Cancelar
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-[#00FF6E]/20 py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p className="mb-2 font-semibold">New Look - Provador Virtual com IA</p>
          <p className="text-sm">Experimente roupas antes de comprar com tecnologia de ponta</p>
        </div>
      </footer>
    </div>
  );
}
