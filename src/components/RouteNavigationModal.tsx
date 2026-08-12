import React, { useState } from 'react';
import { Product } from '../types';
import { calculateOptimizedRoute } from '../utils/routeOptimizer';
import { StoreMap } from './StoreMap';
import { Navigation, ArrowRight, ArrowLeft, Check, CheckCircle2, Volume2, VolumeX, X, Trophy, MapPin } from 'lucide-react';

interface RouteNavigationModalProps {
  productsOnList: Product[];
  onClose: () => void;
  completedProductIds: number[];
  onToggleCompleteProduct: (productId: number) => void;
}

export const RouteNavigationModal: React.FC<RouteNavigationModalProps> = ({
  productsOnList,
  onClose,
  completedProductIds,
  onToggleCompleteProduct,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const routeSummary = calculateOptimizedRoute(productsOnList);
  const steps = routeSummary.steps;
  const currentStep = steps[currentStepIndex] || steps[0];

  const totalSteps = steps.length;
  const progressPercentage = Math.round(((currentStepIndex + 1) / totalSteps) * 100);

  const isLastStep = currentStepIndex === totalSteps - 1;

  // Identify target products for this current step
  const targetProducts = productsOnList.filter((p) =>
    currentStep.targetProductIds.includes(p.id)
  );

  const handleNextStep = () => {
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  // Mark all products in current step as complete
  const handleMarkStepProductsComplete = () => {
    targetProducts.forEach((p) => {
      if (!completedProductIds.includes(p.id)) {
        onToggleCompleteProduct(p.id);
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[95vh]">
        {/* Navigation Modal Top Bar */}
        <div className="bg-gradient-to-r from-[#006B4F] to-[#00523C] text-white px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-black">
              <Navigation className="w-5 h-5 fill-emerald-950" />
            </div>
            <div>
              <h2 className="text-lg font-bold leading-tight">Navegação Guiada em Tempo Real</h2>
              <p className="text-xs text-emerald-100">
                Passo {currentStepIndex + 1} de {totalSteps} · {currentStep.aisleName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title={soundEnabled ? 'Silenciar avisos sonoros' : 'Ativar avisos sonoros'}
              aria-label="Alternar som da navegação"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-emerald-300" />}
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Sair da navegação"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-emerald-950/10 h-2 w-full overflow-hidden">
          <div
            className="bg-[#F4B400] h-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Modal Main Content Split */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Left Column: Instruction Card & Actions */}
            <div className="space-y-4">
              <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-[#006B4F] text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {currentStep.aisleName}
                  </span>
                  <span className="text-xs font-semibold text-emerald-800">
                    {progressPercentage}% concluído
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-gray-900">{currentStep.title}</h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {currentStep.description}
                </p>
              </div>

              {/* Target Products list for this aisle */}
              {targetProducts.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-gray-800">
                    <span>Produtos para pegar neste corredor ({targetProducts.length}):</span>
                    <button
                      onClick={handleMarkStepProductsComplete}
                      className="text-[#006B4F] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" /> Marcar todos pegos
                    </button>
                  </div>

                  <div className="space-y-2">
                    {targetProducts.map((p) => {
                      const isDone = completedProductIds.includes(p.id);

                      return (
                        <div
                          key={p.id}
                          onClick={() => onToggleCompleteProduct(p.id)}
                          className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                            isDone
                              ? 'bg-emerald-50 border-emerald-300 opacity-80'
                              : 'bg-white border-gray-200 shadow-2xs hover:border-[#006B4F]'
                          }`}
                        >
                          <div>
                            <p className={`font-bold text-xs ${isDone ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                              {p.name}
                            </p>
                            <p className="text-[10px] text-gray-500">
                              {p.shelf} · R$ {p.price.toFixed(2)}
                            </p>
                          </div>

                          <span
                            className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 ${
                              isDone ? 'bg-[#2E8B57] border-[#2E8B57] text-white' : 'border-gray-300'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Final Step Victory Card */}
              {isLastStep && (
                <div className="bg-amber-50 border border-amber-300 rounded-2xl p-5 text-center space-y-3">
                  <Trophy className="w-10 h-10 text-amber-600 mx-auto" />
                  <h4 className="font-extrabold text-gray-900 text-base">
                    Você chegou aos Caixas!
                  </h4>
                  <p className="text-xs text-gray-600 max-w-sm mx-auto">
                    Você encontrou todos os itens com uma rota {routeSummary.totalDistanceMeters}m mais eficiente e economizou tempo!
                  </p>
                </div>
              )}
            </div>

            {/* Right Column: Live Map Preview */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-700">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-[#006B4F]" /> Localização Atual no Mapa
                </span>
                <span className="text-[10px] text-gray-400">Ponto {currentStepIndex + 1}</span>
              </div>

              <StoreMap
                productsOnList={productsOnList}
                activeStepIndex={currentStepIndex}
                completedProductIds={completedProductIds}
                onToggleCompleteProduct={onToggleCompleteProduct}
                isNavigationMode={true}
              />
            </div>
          </div>
        </div>

        {/* Modal Controls Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200/80 flex items-center justify-between gap-3">
          <button
            onClick={handlePrevStep}
            disabled={currentStepIndex === 0}
            className={`py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-colors cursor-pointer ${
              currentStepIndex === 0
                ? 'opacity-40 cursor-not-allowed bg-gray-200 text-gray-500'
                : 'bg-white border border-gray-300 hover:bg-gray-100 text-gray-800'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            Anterior
          </button>

          {isLastStep ? (
            <button
              onClick={onClose}
              className="bg-[#2E8B57] hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm py-2.5 px-6 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Finalizar Navegação
            </button>
          ) : (
            <button
              onClick={handleNextStep}
              className="bg-[#006B4F] hover:bg-[#00523C] text-white font-bold text-xs sm:text-sm py-2.5 px-6 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              Próximo Corredor
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
