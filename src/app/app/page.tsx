"use client";

import { useState, useEffect, useRef } from "react";
import { Camera, Upload, Sparkles, Zap, History, Share2, LogOut, User, Instagram, Facebook, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { isAuthenticated, getCurrentUser, signOut, updateUserCredits } from "@/lib/auth";
import PaymentModal from "../components/PaymentModal";
import HistoryModal from "../components/HistoryModal";
import ShareModal from "../components/ShareModal";

export default function AppPage() {
  const router = useRouter();
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [clothingPhoto, setClothingPhoto] = useState<string | null>(null);
  const [resultPhoto, setResultPhoto] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [credits, setCredits] = useState(5);
  const [userName, setUserName] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const userPhotoInputRef = useRef<HTMLInputElement>(null);
  const clothingPhotoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Verificar autenticação
    if (!isAuthenticated()) {
      router.push("/auth");
      return;
    }

    const user = getCurrentUser();
    if (user) {
      setCredits(user.credits);
      setUserName(user.name);
    }
  }, [router]);

  const handlePhotoUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "user" | "clothing"
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (type === "user") {
          setUserPhoto(result);
        } else {
          setClothingPhoto(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!userPhoto || !clothingPhoto) {
      alert("⚠️ Por favor, adicione ambas as fotos!");
      return;
    }

    if (credits <= 0) {
      alert("⚠️ Você não tem créditos suficientes!");
      setShowPaymentModal(true);
      return;
    }

    setIsProcessing(true);

    // Simulação de processamento de IA
    setTimeout(() => {
      // Simular resultado (na prática, seria uma chamada à API de IA)
      setResultPhoto(userPhoto); // Placeholder - seria a imagem processada
      setCredits(credits - 1);
      updateUserCredits(credits - 1);
      
      // Adicionar ao histórico
      const newHistory = [...history, userPhoto];
      setHistory(newHistory);
      
      setIsProcessing(false);
    }, 3000);
  };

  const handleBuyCredits = (amount: number) => {
    const newCredits = credits + amount;
    setCredits(newCredits);
    updateUserCredits(newCredits);
  };

  const handleLogout = async () => {
    await signOut();
    router.push("/landing");
  };

  const handleShareInstagram = () => {
    if (!resultPhoto) return;
    // Instagram não permite compartilhamento direto via web, então abrimos o app
    alert("📸 Salve a imagem e compartilhe no Instagram!");
  };

  const handleShareFacebook = () => {
    if (!resultPhoto) return;
    const shareUrl = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, '_blank');
  };

  const handleShareWhatsApp = () => {
    if (!resultPhoto) return;
    const text = encodeURIComponent("Olha meu novo look criado com Bellaráh! 🎉✨");
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-pink-200 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  Bellaráh
                </h1>
                <p className="text-xs text-gray-600">New Look</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Créditos */}
              <Button
                onClick={() => setShowPaymentModal(true)}
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold shadow-lg"
              >
                <Zap className="w-4 h-4 mr-2" />
                {credits} Créditos
              </Button>

              {/* Histórico */}
              <Button
                onClick={() => setShowHistoryModal(true)}
                variant="outline"
                size="icon"
                className="border-pink-300 hover:bg-pink-50"
              >
                <History className="w-5 h-5 text-pink-600" />
              </Button>

              {/* Perfil/Logout */}
              <Button
                onClick={handleLogout}
                variant="outline"
                size="icon"
                className="border-pink-300 hover:bg-pink-50"
              >
                <LogOut className="w-5 h-5 text-pink-600" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Message */}
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Olá, <span className="text-pink-600">{userName}</span>! 👋
            </h2>
            <p className="text-gray-600">
              Experimente roupas virtualmente com nossa tecnologia de IA
            </p>
          </div>

          {/* Upload Section */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Sua Foto */}
            <Card className="bg-white/90 backdrop-blur-sm p-6 border-2 border-pink-200 shadow-xl">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <User className="w-6 h-6 text-pink-600" />
                1. Sua Foto
              </h3>
              
              <input
                ref={userPhotoInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handlePhotoUpload(e, "user")}
                className="hidden"
              />

              {userPhoto ? (
                <div className="relative">
                  <img
                    src={userPhoto}
                    alt="Sua foto"
                    className="w-full h-64 object-cover rounded-xl"
                  />
                  <Button
                    onClick={() => userPhotoInputRef.current?.click()}
                    className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-pink-600 shadow-lg"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Trocar
                  </Button>
                </div>
              ) : (
                <button
                  onClick={() => userPhotoInputRef.current?.click()}
                  className="w-full h-64 border-2 border-dashed border-pink-300 rounded-xl flex flex-col items-center justify-center gap-4 hover:bg-pink-50 transition-colors"
                >
                  <Camera className="w-16 h-16 text-pink-400" />
                  <div className="text-center">
                    <p className="font-semibold text-gray-800">Tire ou envie uma foto</p>
                    <p className="text-sm text-gray-600">De corpo inteiro, boa iluminação</p>
                  </div>
                </button>
              )}
            </Card>

            {/* Foto da Roupa */}
            <Card className="bg-white/90 backdrop-blur-sm p-6 border-2 border-purple-200 shadow-xl">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-purple-600" />
                2. Roupa Desejada
              </h3>
              
              <input
                ref={clothingPhotoInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handlePhotoUpload(e, "clothing")}
                className="hidden"
              />

              {clothingPhoto ? (
                <div className="relative">
                  <img
                    src={clothingPhoto}
                    alt="Roupa"
                    className="w-full h-64 object-cover rounded-xl"
                  />
                  <Button
                    onClick={() => clothingPhotoInputRef.current?.click()}
                    className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-purple-600 shadow-lg"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Trocar
                  </Button>
                </div>
              ) : (
                <button
                  onClick={() => clothingPhotoInputRef.current?.click()}
                  className="w-full h-64 border-2 border-dashed border-purple-300 rounded-xl flex flex-col items-center justify-center gap-4 hover:bg-purple-50 transition-colors"
                >
                  <Upload className="w-16 h-16 text-purple-400" />
                  <div className="text-center">
                    <p className="font-semibold text-gray-800">Envie a foto da roupa</p>
                    <p className="text-sm text-gray-600">Qualquer peça que você queira experimentar</p>
                  </div>
                </button>
              )}
            </Card>

            {/* New Look - Resultado */}
            <Card className="bg-white/90 backdrop-blur-sm p-6 border-2 border-gradient-to-br from-pink-300 to-purple-300 shadow-xl">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-pink-600 animate-pulse" />
                3. New Look
              </h3>
              
              {resultPhoto ? (
                <div className="relative">
                  <img
                    src={resultPhoto}
                    alt="Seu New Look"
                    className="w-full h-64 object-cover rounded-xl shadow-lg"
                  />
                  <div className="absolute top-2 left-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    ✨ IA
                  </div>
                </div>
              ) : (
                <div className="w-full h-64 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-pink-50 to-purple-50">
                  <Sparkles className="w-16 h-16 text-gray-300" />
                  <div className="text-center">
                    <p className="font-semibold text-gray-500">Seu resultado aparecerá aqui</p>
                    <p className="text-sm text-gray-400">Aguardando processamento...</p>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Generate Button */}
          <div className="text-center mb-8">
            <Button
              onClick={handleGenerate}
              disabled={!userPhoto || !clothingPhoto || isProcessing}
              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-lg px-12 py-8 rounded-full shadow-2xl disabled:opacity-50 transform transition-all duration-300 hover:scale-105"
            >
              {isProcessing ? (
                <>
                  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin mr-3" />
                  Processando Mágica...
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6 mr-3" />
                  Experimentar Roupa (1 crédito)
                </>
              )}
            </Button>
            <p className="text-sm text-gray-600 mt-4">
              Você tem <span className="font-bold text-pink-600">{credits} créditos</span> disponíveis
            </p>
          </div>

          {/* Share Buttons - Aparecem quando há resultado */}
          {resultPhoto && (
            <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl border-2 border-pink-200 shadow-xl mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Compartilhe seu New Look! 🎉
              </h3>
              <div className="flex flex-wrap justify-center gap-4">
                <Button
                  onClick={handleShareInstagram}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold px-6 py-6 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105"
                >
                  <Instagram className="w-5 h-5 mr-2" />
                  Instagram
                </Button>
                
                <Button
                  onClick={handleShareFacebook}
                  className="bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold px-6 py-6 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105"
                >
                  <Facebook className="w-5 h-5 mr-2" />
                  Facebook
                </Button>
                
                <Button
                  onClick={handleShareWhatsApp}
                  className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold px-6 py-6 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp
                </Button>
              </div>
              
              <div className="mt-6 text-center">
                <Button
                  onClick={() => {
                    setUserPhoto(null);
                    setClothingPhoto(null);
                    setResultPhoto(null);
                  }}
                  variant="outline"
                  className="border-pink-300 text-pink-600 hover:bg-pink-50"
                >
                  Experimentar Outra Roupa
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      {showPaymentModal && (
        <PaymentModal
          onClose={() => setShowPaymentModal(false)}
          onBuyCredits={handleBuyCredits}
        />
      )}

      {showHistoryModal && (
        <HistoryModal
          history={history}
          onClose={() => setShowHistoryModal(false)}
        />
      )}

      {showShareModal && resultPhoto && (
        <ShareModal
          imageUrl={resultPhoto}
          onClose={() => setShowShareModal(false)}
        />
      )}
    </div>
  );
}
