import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQty, onRemoveItem }) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const freeShippingThreshold = 5000;
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fadeIn">
      {/* Background click to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Drawer */}
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-slideLeft">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-neutral-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#BF3B2C]" />
              <h3 className="text-sm font-bold tracking-[0.12em] uppercase text-neutral-900">
                Shopping Bag ({cartItems.reduce((acc, i) => acc + i.qty, 0)})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-neutral-500 hover:text-black hover:bg-neutral-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="bg-[#FAF4EB] p-3 rounded border border-[#DEAF5D]/30">
            <div className="flex items-center justify-between text-[11px] mb-1.5 font-medium text-neutral-700">
              {remainingForFreeShipping > 0 ? (
                <span>Add <strong className="text-[#BF3B2C]">₹{remainingForFreeShipping.toLocaleString('en-IN')}</strong> more for <strong>FREE Shipping</strong></span>
              ) : (
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  🎉 You have unlocked Free Express Shipping!
                </span>
              )}
              <span className="text-neutral-500">{Math.round(progress)}%</span>
            </div>
            <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#BF3B2C] transition-all duration-500" 
                style={{ width: `${progress}%` }} 
              />
            </div>
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
              <p className="text-sm font-medium text-neutral-600">Your shopping bag is empty.</p>
              <p className="text-xs text-neutral-400 mt-1">Explore our handcrafted kurtas and weaves.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 pb-4 border-b border-neutral-100 items-start"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-24 object-cover rounded-sm bg-neutral-100 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#BF3B2C] block">
                    {item.craft}
                  </span>
                  <h4 className="text-xs font-semibold text-neutral-900 truncate mt-0.5">
                    {item.name}
                  </h4>
                  <div className="text-[11px] text-neutral-500 mt-0.5">
                    Size: <span className="font-medium text-neutral-700">{item.size}</span>
                  </div>
                  <div className="text-xs font-bold text-neutral-900 mt-1.5">
                    ₹{item.price.toLocaleString('en-IN')}
                  </div>

                  {/* Quantity & Delete */}
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="flex items-center border border-neutral-300 rounded-sm">
                      <button
                        onClick={() => onUpdateQty(item.id, Math.max(1, item.qty - 1))}
                        className="px-2 py-0.5 text-xs text-neutral-600 hover:bg-neutral-100"
                      >
                        -
                      </button>
                      <span className="px-2.5 py-0.5 text-xs font-semibold text-neutral-900">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        className="px-2 py-0.5 text-xs text-neutral-600 hover:bg-neutral-100"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-neutral-400 hover:text-red-600 transition-colors p-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-neutral-200 bg-[#FAF4EB]/60">
            <div className="space-y-1.5 text-xs text-neutral-600 mb-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-neutral-900">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span className="text-emerald-700 font-medium">
                  {remainingForFreeShipping === 0 ? 'FREE' : '₹150'}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-neutral-900 pt-1.5 border-t border-neutral-200">
                <span>Total Amount</span>
                <span className="text-[#BF3B2C]">
                  ₹{(subtotal + (remainingForFreeShipping === 0 ? 0 : 150)).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <button
              onClick={() => alert("Proceeding to secure checkout with order value: ₹" + (subtotal + (remainingForFreeShipping === 0 ? 0 : 150)))}
              className="w-full bg-[#BF3B2C] hover:bg-[#992E22] text-white py-3 text-xs font-bold uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-neutral-500 mt-2.5">
              <ShieldCheck className="w-3.5 h-3.5 text-neutral-600" />
              <span>100% Genuine Handcrafted • Safe & Secure Payment</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
