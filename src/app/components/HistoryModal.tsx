"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X, AlertCircle, History, Check, Trash2 } from "lucide-react";

interface HistoryModalProps {
  onClose: () => void;
  simulations: any[];
  onViewItem: (simulation: any) => void;
  onDeleteItem: (simulationId: string) => void;
}

export default function HistoryModal({ onClose, simulations, onViewItem, onDeleteItem }: HistoryModalProps) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="bg-white p-8 max-w-4xl w-full max-h-[80vh] overflow-y-auto shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Histórico de Simulações
          </h3>
          <Button onClick={onClose} variant="ghost" size="icon">
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-600 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-pink-500" />
            Visualizar simulações anteriores custa 1 crédito
          </p>
        </div>
        
        {simulations.length === 0 ? (
          <div className="text-center py-12">
            <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Nenhuma simulação ainda</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-4">
            {simulations.map((sim) => (
              <div key={sim.id} className="relative group">
                <img
                  src={sim.result_photo_url}
                  alt="Simulação"
                  className="w-full aspect-[3/4] object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-2">
                  <Button
                    onClick={() => onViewItem(sim)}
                    size="sm"
                    className="bg-white text-pink-600 hover:bg-pink-50"
                  >
                    <Check className="w-4 h-4 mr-1" />
                    Ver
                  </Button>
                  <Button
                    onClick={() => onDeleteItem(sim.id)}
                    size="sm"
                    variant="destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
