"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, CreditCard, Zap, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paymentMethod = searchParams.get("method") || "pix";

  const [pixCopied, setPixCopied] = useState(false);
  const [cardData, setCardData] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });
  const [processing, setProcessing] = useState(false);

  // Chave PIX simulada
  const pixKey = "00020126580014br.gov.bcb.pix0136a1b2c3d4-e5f6-7890-abcd-ef1234567890520400005303986540510.005802BR5925NEW LOOK PROVADOR VIRTU6009SAO PAULO62070503***63041D3A";

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixKey);
    setPixCopied(true);
    setTimeout(() => setPixCopied(false), 2000);
  };

  const handleCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    // Simulação de processamento
    setTimeout(() => {
      setProcessing(false);
      alert("✅ Pagamento aprovado! 10 créditos adicionados à sua conta.");
      router.push("/");
    }, 2500);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(" ");
    } else {
      return value;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.slice(0, 2) + "/" + v.slice(2, 4);
    }
    return v;
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      {/* Header */}
      <header className="border-b border-[#D4A5A5]/30 py-6 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <Button
            onClick={() => router.push("/")}
            variant="ghost"
            className="text-[#D4A5A5] hover:bg-[#D4A5A5]/10"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">
            <span className="bg-gradient-to-r from-[#D4A5A5] to-[#D4AF37] bg-clip-text text-transparent">
              Finalizar Pagamento
            </span>
          </h1>

          {/* Resumo da Compra */}
          <Card className="bg-white border-[#D4A5A5]/30 p-6 mb-8 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Zap className="w-8 h-8 text-[#D4AF37]" />
                <div>
                  <p className="text-2xl font-bold text-[#D4A5A5]">10 Créditos</p>
                  <p className="text-sm text-[#7A7A7A]">Pacote New Look</p>
                </div>
              </div>
              <p className="text-3xl font-bold text-[#4A4A4A]">R$ 9,90</p>
            </div>
          </Card>

          {/* Pagamento PIX */}
          {paymentMethod === "pix" && (
            <Card className="bg-white border-[#D4A5A5]/30 p-8 shadow-xl">
              <div className="text-center mb-6">
                <Zap className="w-16 h-16 text-[#D4AF37] mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2 text-[#4A4A4A]">Pagamento via PIX</h2>
                <p className="text-[#7A7A7A]">Escaneie o QR Code ou copie a chave PIX</p>
              </div>

              {/* QR Code Simulado */}
              <div className="bg-gradient-to-br from-[#FAF9F6] to-[#F5F0F0] rounded-xl p-8 mb-6 flex items-center justify-center border-2 border-[#D4A5A5]/20">
                <div className="w-64 h-64 bg-white rounded-lg flex items-center justify-center shadow-lg">
                  <div className="text-center text-[#7A7A7A]">
                    <div className="grid grid-cols-8 gap-1 mb-4">
                      {Array.from({ length: 64 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 ${
                            Math.random() > 0.5 ? "bg-[#4A4A4A]" : "bg-white"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs font-bold text-[#4A4A4A]">QR CODE PIX</p>
                  </div>
                </div>
              </div>

              {/* Chave PIX */}
              <div className="space-y-4">
                <Label className="text-[#4A4A4A]">Chave PIX Copia e Cola</Label>
                <div className="flex gap-2">
                  <Input
                    value={pixKey}
                    readOnly
                    className="bg-[#FAF9F6] border-[#D4A5A5]/40 text-[#4A4A4A] font-mono text-sm"
                  />
                  <Button
                    onClick={handleCopyPix}
                    className="bg-gradient-to-r from-[#D4A5A5] to-[#D4AF37] hover:opacity-90 text-white shadow-lg"
                  >
                    {pixCopied ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <Copy className="w-5 h-5" />
                    )}
                  </Button>
                </div>
                {pixCopied && (
                  <p className="text-[#D4A5A5] text-sm font-semibold">✓ Chave PIX copiada!</p>
                )}
              </div>

              <div className="mt-8 p-4 bg-[#D4A5A5]/10 border border-[#D4A5A5]/30 rounded-lg">
                <p className="text-sm text-[#4A4A4A] text-center">
                  ⏱️ Após o pagamento, seus créditos serão adicionados automaticamente em até 2 minutos
                </p>
              </div>
            </Card>
          )}

          {/* Pagamento Cartão */}
          {paymentMethod === "card" && (
            <Card className="bg-white border-[#D4A5A5]/30 p-8 shadow-xl">
              <div className="text-center mb-6">
                <CreditCard className="w-16 h-16 text-[#D4A5A5] mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2 text-[#4A4A4A]">Pagamento com Cartão</h2>
                <p className="text-[#7A7A7A]">Preencha os dados do seu cartão</p>
              </div>

              <form onSubmit={handleCardSubmit} className="space-y-6">
                {/* Número do Cartão */}
                <div>
                  <Label htmlFor="cardNumber" className="text-[#4A4A4A] mb-2 block">
                    Número do Cartão
                  </Label>
                  <Input
                    id="cardNumber"
                    type="text"
                    placeholder="0000 0000 0000 0000"
                    maxLength={19}
                    value={cardData.number}
                    onChange={(e) =>
                      setCardData({
                        ...cardData,
                        number: formatCardNumber(e.target.value),
                      })
                    }
                    className="bg-[#FAF9F6] border-[#D4A5A5]/40 text-[#4A4A4A] text-lg"
                    required
                  />
                </div>

                {/* Nome no Cartão */}
                <div>
                  <Label htmlFor="cardName" className="text-[#4A4A4A] mb-2 block">
                    Nome no Cartão
                  </Label>
                  <Input
                    id="cardName"
                    type="text"
                    placeholder="NOME COMPLETO"
                    value={cardData.name}
                    onChange={(e) =>
                      setCardData({
                        ...cardData,
                        name: e.target.value.toUpperCase(),
                      })
                    }
                    className="bg-[#FAF9F6] border-[#D4A5A5]/40 text-[#4A4A4A]"
                    required
                  />
                </div>

                {/* Validade e CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry" className="text-[#4A4A4A] mb-2 block">
                      Validade
                    </Label>
                    <Input
                      id="expiry"
                      type="text"
                      placeholder="MM/AA"
                      maxLength={5}
                      value={cardData.expiry}
                      onChange={(e) =>
                        setCardData({
                          ...cardData,
                          expiry: formatExpiry(e.target.value),
                        })
                      }
                      className="bg-[#FAF9F6] border-[#D4A5A5]/40 text-[#4A4A4A]"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv" className="text-[#4A4A4A] mb-2 block">
                      CVV
                    </Label>
                    <Input
                      id="cvv"
                      type="text"
                      placeholder="000"
                      maxLength={4}
                      value={cardData.cvv}
                      onChange={(e) =>
                        setCardData({
                          ...cardData,
                          cvv: e.target.value.replace(/\D/g, ""),
                        })
                      }
                      className="bg-[#FAF9F6] border-[#D4A5A5]/40 text-[#4A4A4A]"
                      required
                    />
                  </div>
                </div>

                {/* Botão de Pagamento */}
                <Button
                  type="submit"
                  disabled={processing}
                  className="w-full bg-gradient-to-r from-[#D4A5A5] to-[#D4AF37] hover:opacity-90 text-white font-bold rounded-full py-6 text-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 shadow-lg"
                >
                  {processing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Processando...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5 mr-2" />
                      Pagar R$ 9,90
                    </>
                  )}
                </Button>

                <div className="mt-4 p-4 bg-[#D4A5A5]/10 border border-[#D4A5A5]/30 rounded-lg">
                  <p className="text-xs text-[#4A4A4A] text-center">
                    🔒 Pagamento seguro e criptografado
                  </p>
                </div>
              </form>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
