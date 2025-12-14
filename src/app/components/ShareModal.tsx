"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X, AlertCircle } from "lucide-react";
import { shareToSocial } from "@/lib/ai";

interface ShareModalProps {
  onClose: () => void;
  imageUrl: string;
}

export default function ShareModal({ onClose, imageUrl }: ShareModalProps) {
  const handleShare = (platform: string) => {
    shareToSocial(platform, imageUrl, "Olha meu New Look! 💃✨ #NewLook");
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="bg-white p-8 max-w-md w-full shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Compartilhar
          </h3>
          <Button onClick={onClose} variant="ghost" size="icon">
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-600 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-pink-500" />
            Sua imagem incluirá a marca d'água "New Look"
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => handleShare("whatsapp")}
            className="bg-green-500 hover:bg-green-600 text-white rounded-full py-6"
          >
            WhatsApp
          </Button>
          
          <Button
            onClick={() => handleShare("facebook")}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full py-6"
          >
            Facebook
          </Button>
          
          <Button
            onClick={() => handleShare("twitter")}
            className="bg-sky-500 hover:bg-sky-600 text-white rounded-full py-6"
          >
            Twitter
          </Button>
          
          <Button
            onClick={() => handleShare("pinterest")}
            className="bg-red-600 hover:bg-red-700 text-white rounded-full py-6"
          >
            Pinterest
          </Button>
        </div>
      </Card>
    </div>
  );
}
