"use client";

import { useState } from "react";
import { Sparkles, ArrowRight, ArrowLeft, Heart, ShoppingBag, Camera, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";

type QuizStep = {
  question: string;
  options: { text: string; icon: any; value: string }[];
};

const quizSteps: QuizStep[] = [
  {
    question: "Qual é o seu maior desafio ao comprar roupas online?",
    options: [
      { text: "Não sei como vai ficar em mim", icon: Camera, value: "fit" },
      { text: "Medo de não gostar depois", icon: Heart, value: "regret" },
      { text: "Perco muito tempo escolhendo", icon: Zap, value: "time" },
      { text: "Sempre erro o tamanho", icon: ShoppingBag, value: "size" },
    ],
  },
  {
    question: "Com que frequência você compra roupas online?",
    options: [
      { text: "Toda semana", icon: Sparkles, value: "weekly" },
      { text: "Todo mês", icon: ShoppingBag, value: "monthly" },
      { text: "Às vezes", icon: Heart, value: "sometimes" },
      { text: "Raramente", icon: Camera, value: "rarely" },
    ],
  },
  {
    question: "O que te faria comprar mais roupas online?",
    options: [
      { text: "Ver como fica em mim antes", icon: Camera, value: "preview" },
      { text: "Ter certeza do tamanho", icon: Zap, value: "size" },
      { text: "Economizar tempo", icon: Sparkles, value: "time" },
      { text: "Mais variedade de estilos", icon: Heart, value: "variety" },
    ],
  },
];

export default function QuizPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleAnswer = (value: string) => {
    setIsAnimating(true);
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentStep < quizSteps.length - 1) {
        setCurrentStep(currentStep + 1);
        setIsAnimating(false);
      } else {
        // Quiz completo - redirecionar para autenticação
        router.push("/auth");
      }
    }, 300);
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setAnswers(answers.slice(0, -1));
    } else {
      router.push("/landing");
    }
  };

  const progress = ((currentStep + 1) / quizSteps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-purple-500" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              Bellaráh
            </h1>
          </div>
          <p className="text-gray-600 font-medium">Descubra seu estilo perfeito</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-700">
              Pergunta {currentStep + 1} de {quizSteps.length}
            </span>
            <span className="text-sm font-semibold text-purple-600">{Math.round(progress)}%</span>
          </div>
          <div className="w-full h-3 bg-white/80 rounded-full overflow-hidden shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-purple-600 transition-all duration-500 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Quiz Card */}
        <Card className={`bg-white/90 backdrop-blur-sm p-8 md:p-12 shadow-2xl border-2 border-pink-200 transition-all duration-300 ${isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center leading-relaxed">
            {quizSteps[currentStep].question}
          </h2>

          <div className="grid gap-4">
            {quizSteps[currentStep].options.map((option, index) => {
              const Icon = option.icon;
              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.value)}
                  className="group relative bg-gradient-to-r from-pink-50 to-purple-50 hover:from-pink-100 hover:to-purple-100 border-2 border-pink-200 hover:border-purple-400 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-lg font-semibold text-gray-800 group-hover:text-purple-600 transition-colors">
                      {option.text}
                    </span>
                  </div>
                  <div className="absolute top-1/2 right-6 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-6 h-6 text-purple-600" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Back Button */}
          <div className="mt-8 text-center">
            <Button
              onClick={handleBack}
              variant="ghost"
              className="text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </div>
        </Card>

        {/* Motivational Text */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-600">
            ✨ Você está a poucos passos de transformar sua experiência de compras!
          </p>
        </div>
      </div>
    </div>
  );
}
