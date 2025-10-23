import React, { useState } from 'react';
import { CreditCard, ShoppingCart, Check, X, Download, FileText } from 'lucide-react';

interface PaymentSystemProps {
  cart: string[];
  plans: any[];
  onPaymentComplete: () => void;
}

const PaymentSystem: React.FC<PaymentSystemProps> = ({ cart, plans, onPaymentComplete }) => {
  const [paymentStep, setPaymentStep] = useState<'cart' | 'payment' | 'success'>('cart');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const cartPlans = plans.filter(plan => cart.includes(plan.id));
  const subtotal = cartPlans.reduce((sum, plan) => sum + plan.price, 0);
  const platformFee = Math.round(subtotal * 0.05); // 5% frais plateforme
  const total = subtotal + platformFee;

  const handlePayment = () => {
    // Simulation du paiement
    setTimeout(() => {
      setPaymentStep('success');
      setTimeout(() => {
        onPaymentComplete();
        setPaymentStep('cart');
      }, 3000);
    }, 2000);
  };

  if (paymentStep === 'success') {
    return (
      <div className="py-20 bg-gray-50 min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="text-green-600" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Paiement réussi !
            </h2>
            <p className="text-gray-600 mb-6">
              Vos plans sont maintenant disponibles en téléchargement.
            </p>
            <div className="space-y-3">
              {cartPlans.map(plan => (
                <div key={plan.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium">{plan.title}</span>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <Download size={16} />
                    <span>Télécharger</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (paymentStep === 'payment') {
    return (
      <div className="py-20 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Payment Form */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Informations de paiement</h2>
              
              <div className="space-y-4 mb-6">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-blue-600"
                  />
                  <CreditCard className="text-gray-400" size={20} />
                  <span>Carte bancaire</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="mobile"
                    checked={paymentMethod === 'mobile'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-blue-600"
                  />
                  <span>💳</span>
                  <span>Mobile Money (Orange Money, Wave)</span>
                </label>
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Numéro de carte
                    </label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date d'expiration
                      </label>
                      <input
                        type="text"
                        placeholder="MM/AA"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'mobile' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Numéro de téléphone
                    </label>
                    <input
                      type="tel"
                      placeholder="+221 XX XXX XX XX"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              )}

              <div className="flex space-x-4 mt-8">
                <button
                  onClick={() => setPaymentStep('cart')}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Retour
                </button>
                <button
                  onClick={handlePayment}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Payer {total.toLocaleString()} FCFA
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Récapitulatif</h3>
              <div className="space-y-4">
                {cartPlans.map(plan => (
                  <div key={plan.id} className="flex justify-between items-center">
                    <div>
                      <div className="font-medium text-gray-900">{plan.title}</div>
                      <div className="text-sm text-gray-500">{plan.vendorName}</div>
                    </div>
                    <div className="font-medium">{plan.price.toLocaleString()} FCFA</div>
                  </div>
                ))}
              </div>
              
              <div className="border-t pt-4 mt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span>{subtotal.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Frais plateforme (5%)</span>
                  <span>{platformFee.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total</span>
                  <span>{total.toLocaleString()} FCFA</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Répartition des revenus</h4>
                <div className="text-sm text-blue-800 space-y-1">
                  <div className="flex justify-between">
                    <span>Vendeurs (80%)</span>
                    <span>{Math.round(subtotal * 0.8).toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Plateforme (20%)</span>
                    <span>{Math.round(subtotal * 0.2).toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Mon panier
          </h1>
          <p className="text-gray-600">
            {cart.length} plan{cart.length > 1 ? 's' : ''} sélectionné{cart.length > 1 ? 's' : ''}
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <ShoppingCart className="mx-auto text-gray-400 mb-4" size={64} />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Votre panier est vide
            </h3>
            <p className="text-gray-600">
              Parcourez notre marketplace pour découvrir des plans d'architecture.
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartPlans.map(plan => (
                <div key={plan.id} className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={plan.images[0]} 
                      alt={plan.title}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{plan.title}</h3>
                      <p className="text-sm text-gray-600">{plan.vendorName}</p>
                      <p className="text-sm text-gray-500">{plan.surface}m² • {plan.category}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        {plan.files.map((file: any, index: number) => (
                          <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                            {file.type}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-blue-600 mb-2">
                        {plan.price.toLocaleString()} FCFA
                      </div>
                      <button
                        onClick={() => {/* removeFromCart logic */}}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Résumé</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span>Sous-total</span>
                    <span>{subtotal.toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Frais plateforme</span>
                    <span>{platformFee.toLocaleString()} FCFA</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>{total.toLocaleString()} FCFA</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setPaymentStep('payment')}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center space-x-2"
                >
                  <CreditCard size={16} />
                  <span>Procéder au paiement</span>
                </button>

                <div className="mt-4 text-xs text-gray-500 text-center">
                  <p>Paiement sécurisé par Stripe</p>
                  <p>Téléchargement immédiat après paiement</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentSystem;