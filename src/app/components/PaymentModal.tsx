"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X, Zap, CreditCard, QrCode, ArrowLeft } from "lucide-react";
import { useState } from "react";

interface PaymentModalProps {
  onClose: () => void;
  onBuyCredits: (amount: number) => void;
}

export default function PaymentModal({ onClose, onBuyCredits }: PaymentModalProps) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number>(0);
  const [selectedPrice, setSelectedPrice] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card" | null>(null);

  const handleSelectPlan = (amount: number, price: string) => {
    setSelectedAmount(amount);
    setSelectedPrice(price);
    setShowCheckout(true);
  };

  const handlePayment = () => {
    if (!paymentMethod) {
      alert("⚠️ Por favor, selecione uma forma de pagamento!");
      return;
    }

    // Simular processamento de pagamento
    alert(`✅ Pagamento processado com sucesso!\n\n${selectedAmount} créditos adicionados via ${paymentMethod === "pix" ? "PIX" : "Cartão de Crédito"}`);
    onBuyCredits(selectedAmount);
    setShowCheckout(false);
    onClose();
  };

  const handleBackToPlans = () => {
    setShowCheckout(false);
    setPaymentMethod(null);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <Card className="bg-white p-6 max-w-md w-full shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
        {/* Botão de Fechar - Fixo no topo */}
        <Button 
          onClick={onClose} 
          variant="ghost" 
          size="icon"
          className="absolute top-2 right-2 hover:bg-gray-100 z-10"
        >
          <X className="w-5 h-5" />
        </Button>

        {!showCheckout ? (
          <>
            {/* Tela de Seleção de Planos */}
            <div className="mb-4 pr-8">
              <h3 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Adquirir Créditos
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                Escolha seu plano e finalize a compra
              </p>
            </div>
            
            <div className="space-y-3 mb-4">
              {/* Plano 10 Créditos */}
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-4 border-2 border-pink-300">
                <Zap className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-pink-600 mb-1 text-center">10 Créditos</p>
                <p className="text-xl font-bold text-gray-800 text-center mb-3">R$ 9,90</p>
                <Button
                  onClick={() => handleSelectPlan(10, "R$ 9,90")}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold py-2"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Comprar Agora
                </Button>
              </div>
              
              {/* Plano 30 Créditos */}
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-4 border-2 border-pink-300">
                <Zap className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-pink-600 mb-1 text-center">30 Créditos</p>
                <p className="text-xl font-bold text-gray-800 text-center">R$ 24,90</p>
                <span className="block text-xs text-green-600 font-semibold text-center mb-3">Economize 15%</span>
                <Button
                  onClick={() => handleSelectPlan(30, "R$ 24,90")}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold py-2"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Comprar Agora
                </Button>
              </div>
              
              {/* Plano 100 Créditos */}
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-4 border-2 border-pink-300">
                <Zap className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-pink-600 mb-1 text-center">100 Créditos</p>
                <p className="text-xl font-bold text-gray-800 text-center">R$ 69,90</p>
                <span className="block text-xs text-green-600 font-semibold text-center mb-3">Economize 30%</span>
                <Button
                  onClick={() => handleSelectPlan(100, "R$ 69,90")}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold py-2"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Comprar Agora
                </Button>
              </div>
            </div>
            
            <p className="text-xs text-gray-500 text-center">
              Pagamento seguro via PIX ou Cartão de Crédito
            </p>
          </>
        ) : (
          <>
            {/* Tela de Checkout */}
            <Button
              onClick={handleBackToPlans}
              variant="ghost"
              className="mb-4 text-pink-600 hover:text-pink-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar aos planos
            </Button>

            <div className="mb-6">
              <h3 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-2">
                Finalizar Compra
              </h3>
              <div className="bg-pink-50 rounded-lg p-4 border border-pink-200">
                <p className="text-sm text-gray-600">Você está comprando:</p>
                <p className="text-2xl font-bold text-pink-600">{selectedAmount} Créditos</p>
                <p className="text-xl font-bold text-gray-800">{selectedPrice}</p>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-gray-800 mb-3">Escolha a forma de pagamento:</h4>
              
              <div className="space-y-3">
                {/* Opção PIX */}
                <button
                  onClick={() => setPaymentMethod("pix")}
                  className={`w-full p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === "pix"
                      ? "border-pink-500 bg-pink-50"
                      : "border-gray-300 hover:border-pink-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      paymentMethod === "pix" ? "bg-pink-500" : "bg-gray-200"
                    }`}>
                      <QrCode className={`w-6 h-6 ${
                        paymentMethod === "pix" ? "text-white" : "text-gray-600"
                      }`} />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-gray-800">PIX</p>
                      <p className="text-sm text-gray-600">Aprovação instantânea</p>
                    </div>
                  </div>
                </button>

                {/* Opção Cartão de Crédito */}
                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`w-full p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === "card"
                      ? "border-pink-500 bg-pink-50"
                      : "border-gray-300 hover:border-pink-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      paymentMethod === "card" ? "bg-pink-500" : "bg-gray-200"
                    }`}>
                      <CreditCard className={`w-6 h-6 ${
                        paymentMethod === "card" ? "text-white" : "text-gray-600"
                      }`} />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-gray-800">Cartão de Crédito</p>
                      <p className="text-sm text-gray-600">Parcelamento disponível</p>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            <Button
              onClick={handlePayment}
              disabled={!paymentMethod}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-6 rounded-full disabled:opacity-50"
            >
              Confirmar Pagamento
            </Button>

            <p className="text-xs text-gray-500 text-center mt-4">
              🔒 Pagamento 100% seguro e criptografado
            </p>
          </>
        )}
      </Card>
    </div>
  );
}
