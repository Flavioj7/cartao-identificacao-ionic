import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ChevronLeft } from "lucide-react";

export default function About() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card Container */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header with gradient */}
          <div className="h-32 bg-gradient-to-r from-emerald-600 to-emerald-800"></div>

          {/* Content Section */}
          <div className="px-6 py-8">
            {/* Title */}
            <h1 className="text-2xl font-bold text-slate-900 mb-6 text-center">
              Sobre Mim
            </h1>

            {/* About Text */}
            <div className="bg-slate-50 rounded-lg p-5 mb-8">
              <p className="text-slate-700 leading-relaxed text-sm">
                Olá! Meu nome é Flávio Martins dos Santos Junior, sou aluno do curso de
                <strong> Superior em Análise e Desenvolvimento de Sistemas</strong> no Centro
                Universitário Augusto Motta (UNISUAM).
              </p>
              <p className="text-slate-700 leading-relaxed text-sm mt-4">
                Estou cursando o módulo de <strong>Desenvolvimento de Aplicativo Mobile</strong> e
                aprendendo a criar soluções inovadoras utilizando tecnologias modernas como Ionic,
                React e outras ferramentas de desenvolvimento.
              </p>
              <p className="text-slate-700 leading-relaxed text-sm mt-4">
                Tenho interesse em desenvolvimento full-stack e estou sempre buscando aprimorar
                minhas habilidades em programação, design de interfaces e arquitetura de sistemas.
              </p>
            </div>

            {/* Additional Information */}
            <div className="space-y-3 mb-8">
              <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                <p className="text-xs font-semibold text-blue-900 mb-1">Contato</p>
                <p className="text-sm text-blue-800">juniorflavio677@gmail.com</p>
              </div>
              <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded">
                <p className="text-xs font-semibold text-purple-900 mb-1">Email Institucional</p>
                <p className="text-sm text-purple-800">flaviomartinsjunior@souunisuam.com.br</p>
              </div>
              <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded">
                <p className="text-xs font-semibold text-green-900 mb-1">Telefone</p>
                <p className="text-sm text-green-800">(21) 9936-11481</p>
              </div>
            </div>

            {/* Navigation Button */}
            <Button
              onClick={() => setLocation("/")}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg"
            >
              <ChevronLeft size={20} />
              Voltar ao Cartão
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
