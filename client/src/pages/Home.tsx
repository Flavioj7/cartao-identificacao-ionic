import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ChevronRight } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card Container */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header with gradient */}
          <div className="h-32 bg-gradient-to-r from-blue-600 to-blue-800"></div>

          {/* Profile Section */}
          <div className="px-6 pb-6">
            {/* Profile Image - overlapping header */}
            <div className="flex justify-center -mt-16 mb-4">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663138871437/6vj4k7aCx7MUB4XKZkENz9/flavio-profile-FSYUrAurmbiGj3DxEpwEmQ.webp"
                alt="Foto de perfil"
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
              />
            </div>

            {/* Student Information */}
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-slate-900 mb-1">
                Flávio Martins dos Santos Junior
              </h1>
              <p className="text-sm text-slate-600 font-medium">
                Superior em Análise e Desenvolvimento de Sistemas
              </p>
            </div>

            {/* Information Grid */}
            <div className="bg-slate-50 rounded-lg p-4 mb-6 space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-sm font-semibold text-slate-700">Matrícula:</span>
                <span className="text-sm text-slate-900 font-medium">25106572</span>
              </div>
              <div className="border-t border-slate-200 pt-3"></div>
              <div className="flex justify-between items-start">
                <span className="text-sm font-semibold text-slate-700">Turma:</span>
                <span className="text-sm text-slate-900 font-medium">ADS0301M</span>
              </div>
              <div className="border-t border-slate-200 pt-3"></div>
              <div className="flex justify-between items-start">
                <span className="text-sm font-semibold text-slate-700">Unidade:</span>
                <span className="text-sm text-slate-900 font-medium">BS</span>
              </div>
              <div className="border-t border-slate-200 pt-3"></div>
              <div className="flex justify-between items-start">
                <span className="text-sm font-semibold text-slate-700">Turno:</span>
                <span className="text-sm text-slate-900 font-medium">Manhã</span>
              </div>
            </div>

            {/* Navigation Button */}
            <Button
              onClick={() => setLocation("/about")}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg"
            >
              Ver Mais Informações
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="text-center mt-6 text-xs text-slate-600">
          <p>Centro Universitário Augusto Motta - UNISUAM</p>
          <p>Cartão de Identificação Digital - 2026</p>
        </div>
      </div>
    </div>
  );
}
