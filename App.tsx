
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import DestinationCard from './components/DestinationCard';
import SupportChat from './components/SupportChat';
import { DESTINATIONS } from './constants';
import { RideStatus, Destination } from './types';

const App: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pickupLocation, setPickupLocation] = useState('');
  const [status, setStatus] = useState<RideStatus>('idle');
  const [showMCXModal, setShowMCXModal] = useState(false);

  const selectedDestination = DESTINATIONS.find(d => d.id === selectedId);

  const handleStartRequest = useCallback(() => {
    if (!selectedId) return;
    setStatus('selecting_pickup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedId]);

  const handleConfirmPickup = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupLocation.trim()) return;
    
    setStatus('requesting');
    
    // Simulating API call / Server check
    setTimeout(() => {
      setStatus('payment_pending');
      setShowMCXModal(true);
    }, 1800);
  }, [pickupLocation]);

  const confirmPayment = () => {
    setShowMCXModal(false);
    setStatus('confirmed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetRide = () => {
    setSelectedId(null);
    setPickupLocation('');
    setStatus('idle');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (showMCXModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showMCXModal]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col overflow-x-hidden antialiased">
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 flex flex-col items-center">
        {status === 'idle' && (
          <div className="w-full space-y-6 sm:space-y-10 animate-fadeIn pb-32 sm:pb-10">
            <div className="text-center space-y-2 pt-2">
              <h2 className="text-2xl sm:text-4xl font-black text-gray-900 px-2 tracking-tight">
                Para onde vamos hoje?
              </h2>
              <p className="text-gray-500 text-sm sm:text-lg px-6 max-w-lg mx-auto leading-relaxed">
                Selecione um dos nossos destinos fixos com a melhor tarifa da região.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 px-1">
              {DESTINATIONS.map((dest) => (
                <DestinationCard 
                  key={dest.id}
                  destination={dest}
                  isSelected={selectedId === dest.id}
                  onSelect={setSelectedId}
                />
              ))}
            </div>

            {/* Floating Bottom Button Container for Mobile - Higher Z-index and better blur */}
            <div className="fixed bottom-0 left-0 right-0 p-5 bg-white/80 backdrop-blur-md border-t border-gray-100 sm:static sm:bg-none sm:p-0 sm:mt-8 sm:border-0 z-40 safe-bottom">
              <div className="max-w-xs mx-auto">
                <button
                  disabled={!selectedId}
                  onClick={handleStartRequest}
                  className={`w-full h-[60px] flex items-center justify-center rounded-2xl font-bold text-lg text-white transition-all duration-300 transform active:scale-95 shadow-xl ${
                    selectedId 
                      ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-200' 
                      : 'bg-gray-300 cursor-not-allowed shadow-none'
                  }`}
                >
                  Confirmar Destino
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}

        {status === 'selecting_pickup' && (
          <div className="w-full max-w-md bg-white rounded-[32px] shadow-2xl p-6 sm:p-8 animate-slideUp border border-gray-100 mt-2 sm:mt-10 mb-20">
            <div className="text-center mb-6 sm:mb-8">
              <div className="bg-blue-50 text-blue-600 w-16 h-16 rounded-3xl rotate-3 flex items-center justify-center mx-auto mb-5 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-gray-900">Ponto de Recolha</h3>
              <p className="text-gray-500 text-sm mt-2">Diga-nos onde o motorista deve encontrá-lo.</p>
            </div>

            <form onSubmit={handleConfirmPickup} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Localização Exata</label>
                <div className="relative">
                  <input 
                    autoFocus
                    required
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="Ex: defronte ao Banco BFA, Rua Direita..."
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-4 text-[16px] text-gray-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all shadow-sm"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0014 3a10.003 10.003 0 00-4.636 18.87l.088.133" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 flex items-center justify-between">
                <div>
                   <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Destino</p>
                   <p className="text-gray-900 font-bold text-lg">{selectedDestination?.name}</p>
                </div>
                <div className="text-right">
                   <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Tarifa Fixa</p>
                   <p className="text-blue-600 font-black text-lg">KZ {selectedDestination?.price.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex flex-col space-y-3 pt-2">
                <button 
                  type="submit"
                  disabled={!pickupLocation.trim()}
                  className="w-full h-[60px] bg-blue-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-100 hover:bg-blue-700 active:scale-[0.97] transition-all disabled:opacity-50"
                >
                  Solicitar Agora
                </button>
                <button 
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="w-full h-[52px] text-gray-400 font-bold text-sm hover:text-gray-600 active:scale-95 transition-all"
                >
                  Alterar Destino
                </button>
              </div>
            </form>
          </div>
        )}

        {status === 'requesting' && (
          <div className="flex flex-col items-center justify-center flex-1 space-y-8 py-20 px-4">
            <div className="relative">
              <div className="w-24 h-24 sm:w-32 sm:h-32 border-[6px] border-blue-50 border-t-blue-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-3 rounded-full shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="text-center max-w-xs space-y-2">
              <h3 className="text-2xl font-black text-gray-900">Quase lá...</h3>
              <p className="text-gray-500 leading-relaxed font-medium">Estamos a preparar a sua viagem para <span className="text-blue-600">{selectedDestination?.name}</span>.</p>
            </div>
          </div>
        )}

        {(status === 'confirmed' || status === 'payment_pending') && !showMCXModal && (
          <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100 animate-slideUp mt-4 mb-20">
            <div className="bg-blue-600 p-8 sm:p-10 text-white text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -mr-20 -mt-20 blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/5 rounded-full -ml-20 -mb-20 blur-2xl"></div>
              
              <div className="relative inline-block mb-6">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-[6px] border-white/20 flex items-center justify-center bg-white/10">
                   <svg className="w-12 h-12 sm:w-14 sm:h-14 text-white success-checkmark" viewBox="0 0 52 52">
                    <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
                    <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
                  </svg>
                </div>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-black mb-2 tracking-tight">Sucesso!</h2>
              <p className="text-sm sm:text-base opacity-80 font-medium">A sua viagem foi confirmada.</p>
            </div>
            
            <div className="p-8 sm:p-10 space-y-6">
              <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100 relative">
                <div className="absolute left-7 top-[38px] bottom-[38px] w-0.5 bg-blue-100 border-dashed border-l-2 border-blue-200"></div>
                <div className="space-y-6 relative">
                  <div className="flex items-center space-x-4">
                    <div className="w-4 h-4 rounded-full border-[3px] border-blue-600 bg-white z-10"></div>
                    <div className="flex-1">
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Ponto de Origem</p>
                      <p className="text-gray-900 font-bold text-sm truncate">{pickupLocation}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-4 h-4 rounded-full bg-blue-600 shadow-lg shadow-blue-200 z-10"></div>
                    <div className="flex-1">
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Destino Final</p>
                      <p className="text-gray-900 font-bold text-sm">{selectedDestination?.name}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-50">
                   <p className="text-[10px] text-blue-400 font-bold uppercase mb-1">Total</p>
                   <p className="text-blue-600 font-black text-xl leading-none">KZ {selectedDestination?.price.toLocaleString()}</p>
                </div>
                <div className="bg-green-50/50 p-4 rounded-2xl border border-green-50">
                   <p className="text-[10px] text-green-400 font-bold uppercase mb-1">Status</p>
                   <p className="text-green-600 font-bold text-sm flex items-center">
                     <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                     Pago MCX
                   </p>
                </div>
              </div>

              <div className="bg-orange-50/50 p-5 rounded-2xl text-orange-800 text-xs sm:text-sm border border-orange-100 leading-relaxed">
                <div className="flex items-start space-x-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-400 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <p className="font-medium">O motorista ligará assim que chegar. Esteja atento ao seu telemóvel.</p>
                </div>
              </div>

              <button 
                onClick={resetRide}
                className="w-full h-[60px] bg-white border-2 border-gray-100 text-gray-500 rounded-2xl font-bold hover:bg-gray-50 active:scale-95 transition-all shadow-sm"
              >
                Novo Pedido
              </button>
            </div>
          </div>
        )}

        {showMCXModal && (
          <div className="fixed inset-0 bg-black/80 flex items-end sm:items-center justify-center p-0 sm:p-6 z-[200] backdrop-blur-md">
            <div className="bg-white rounded-t-[40px] sm:rounded-[32px] w-full max-w-sm overflow-hidden shadow-2xl animate-slideUp sm:animate-scaleIn relative">
              {/* Drag line for mobile intent */}
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-4 sm:hidden"></div>
              
              <div className="p-8 sm:p-10 text-center space-y-8">
                <div className="flex justify-center">
                   <div className="bg-[#f2f2f2] p-4 rounded-3xl flex items-center space-x-3 border border-gray-200 shadow-sm">
                      <div className="bg-[#e47c04] text-white font-black p-2 rounded-xl text-xs shadow-lg shadow-orange-100">MCX</div>
                      <span className="font-bold text-gray-800 tracking-tight text-base">Multicaixa Express</span>
                   </div>
                </div>

                <div className="space-y-1">
                  <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Valor a Autorizar</p>
                  <h3 className="text-4xl font-black text-gray-900">KZ {selectedDestination?.price.toLocaleString()}</h3>
                </div>

                <div className="bg-blue-50/50 p-5 rounded-3xl border border-blue-100 text-left flex items-start space-x-4">
                  <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-100 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-blue-600 font-black uppercase tracking-wider">Ação Necessária</p>
                    <p className="text-blue-900 text-sm font-semibold leading-snug">Verifique a notificação no seu telemóvel para autorizar.</p>
                  </div>
                </div>

                <div className="flex flex-col space-y-3 pt-4">
                  <button 
                    onClick={confirmPayment}
                    className="w-full h-[64px] bg-[#e47c04] text-white rounded-2xl font-bold text-lg shadow-xl shadow-orange-100 active:scale-95 transition-all transform"
                  >
                    Confirmar Pagamento
                  </button>
                  
                  <button 
                    onClick={() => setShowMCXModal(false)}
                    className="h-[52px] text-gray-400 text-sm font-bold hover:text-gray-600 active:scale-95"
                  >
                    Voltar e Cancelar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <SupportChat />

      <footer className="bg-white border-t border-gray-100 py-10 mb-20 sm:mb-0">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-2">
          <p className="text-gray-400 text-xs sm:text-sm font-bold tracking-tight">
            &copy; {new Date().getFullYear()} Ek Boss Sido &bull; Serviços de Transporte
          </p>
          <div className="flex justify-center items-center space-x-3">
             <span className="text-[10px] bg-gray-50 text-gray-400 px-3 py-1 rounded-full border border-gray-100">Lunda Norte</span>
             <span className="text-[10px] bg-gray-50 text-gray-400 px-3 py-1 rounded-full border border-gray-100">Angola</span>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0.5; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.92); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes stroke {
          100% { stroke-dashoffset: 0; }
        }
        @keyframes scale {
          0%, 100% { transform: none; }
          50% { transform: scale3d(1.1, 1.1, 1); }
        }
        @keyframes fill {
          100% { box-shadow: inset 0px 0px 0px 40px #ffffff33; }
        }

        .animate-fadeIn { animation: fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-slideUp { animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-scaleIn { animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

        .success-checkmark {
          display: block;
          stroke-width: 4;
          stroke: #fff;
          stroke-miterlimit: 10;
          box-shadow: inset 0px 0px 0px #fff;
          animation: fill .4s ease-in-out .4s forwards, scale .3s ease-in-out .9s both;
        }

        .checkmark-circle {
          stroke-dasharray: 166;
          stroke-dashoffset: 166;
          stroke-width: 4;
          stroke-miterlimit: 10;
          stroke: #ffffff88;
          fill: none;
          animation: stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .checkmark-check {
          transform-origin: 50% 50%;
          stroke-dasharray: 48;
          stroke-dashoffset: 48;
          animation: stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) 0.8s forwards;
        }

        @media screen and (max-width: 768px) {
          input, select, textarea {
            font-size: 16px !important;
          }
        }

        .safe-top { padding-top: max(1rem, env(safe-area-inset-top)); }
        .safe-bottom { padding-bottom: max(1rem, env(safe-area-inset-bottom)); }
      `}</style>
    </div>
  );
};

export default App;
