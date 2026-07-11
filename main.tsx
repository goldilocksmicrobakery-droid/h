import React, { useState } from 'react';
import { ShoppingBag, ArrowLeft, Send, CheckCircle2, Copy, Check, MessageCircle, MapPin, Truck } from 'lucide-react';
import { CartItem, PreOrderDetails, Order } from '../types';
import { PreOrderCalendar } from './PreOrderCalendar';

interface CheckoutProps {
  cartItems: CartItem[];
  onBackToShop: () => void;
  onClearCart: () => void;
  onOrderCompleted: (order: Order) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({
  cartItems,
  onBackToShop,
  onClearCart,
  onOrderCompleted,
}) => {
  // Get today + 2 days as the default pre-order date string
  const getMinPreorderDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const [date, setDate] = useState<string>(getMinPreorderDate());
  const [type, setType] = useState<'pickup' | 'delivery'>('pickup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [instructions, setInstructions] = useState('');
  const [timeSlot, setTimeSlot] = useState('11:00 AM - 1:00 PM (Morning Fresh)');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState<Order | null>(null);
  const [copiedInvoice, setCopiedInvoice] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = type === 'delivery' ? 300 : 0;
  const total = subtotal + deliveryFee;

  const formatPKR = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || (type === 'delivery' && !address)) {
      alert('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate order placement
    setTimeout(() => {
      const newOrder: Order = {
        id: 'GMB-' + Math.floor(100000 + Math.random() * 900000),
        items: [...cartItems],
        preorder: {
          date,
          type,
          name,
          email,
          phone,
          address: type === 'delivery' ? address : 'Self-Pickup ( Lahore, Pakistan )',
          instructions,
          timeSlot,
        },
        total,
        date: new Date().toISOString(),
        status: 'pending',
      };

      // Persist in localStorage so they can track it
      const savedOrders = JSON.parse(localStorage.getItem('gmb_orders') || '[]');
      savedOrders.push(newOrder);
      localStorage.setItem('gmb_orders', JSON.stringify(savedOrders));

      setIsSubmitting(false);
      setOrderResult(newOrder);
      onOrderCompleted(newOrder);
    }, 1500);
  };

  // Compile full invoice message for WhatsApp integration
  const getWhatsAppMessage = (order: Order) => {
    const itemsText = order.items
      .map((item) => `• ${item.product.name} x${item.quantity} (${formatPKR(item.product.price * item.quantity)})`)
      .join('\n');

    const message = `🍞 *NEW PRE-ORDER CONFIRMATION* 🍞
*Order ID:* ${order.id}
*Customer:* ${order.preorder.name}
*Phone:* ${order.preorder.phone}
*Email:* ${order.preorder.email}

*Pre-Order Schedule:*
• *Date:* ${new Date(order.preorder.date).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })}
• *Time Slot:* ${order.preorder.timeSlot}
• *Type:* ${order.preorder.type.toUpperCase()}

*Delivery/Pickup Address:*
${order.preorder.address}

*Ordered Items:*
${itemsText}

*Subtotal:* ${formatPKR(order.total - (order.preorder.type === 'delivery' ? 300 : 0))}
*Delivery Fee:* ${formatPKR(order.preorder.type === 'delivery' ? 300 : 0)}
*Total Amount:* ${formatPKR(order.total)}

*Special Instructions:*
${order.preorder.instructions || 'None'}

Thank you for supporting Goldilocks Microbakery! Irha will contact you on WhatsApp to confirm baking details soon.`;

    return message;
  };

  const handleCopyInvoice = (order: Order) => {
    const text = getWhatsAppMessage(order);
    navigator.clipboard.writeText(text);
    setCopiedInvoice(true);
    setTimeout(() => setCopiedInvoice(false), 3000);
  };

  const handleWhatsAppShare = (order: Order) => {
    const text = encodeURIComponent(getWhatsAppMessage(order));
    // Goldilocks official WhatsApp number or general trigger
    const waUrl = `https://wa.me/923000000000?text=${text}`;
    window.open(waUrl, '_blank', 'noreferrer');
  };

  if (orderResult) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 sm:px-6 lg:py-16">
        <div className="bg-white rounded-3xl border border-brand-peach/40 shadow-lg p-6 sm:p-10 text-center space-y-8 animate-fade-in">
          
          {/* Animated Success Badge */}
          <div className="flex flex-col items-center">
            <div className="h-20 w-20 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 mb-4 animate-bounce">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <p className="text-xs uppercase font-mono tracking-widest text-emerald-600 font-bold">Pre-Order Received!</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-cocoa font-bold mt-1">
              Thank you, {orderResult.preorder.name}!
            </h2>
            <p className="text-brand-cocoa/75 text-sm max-w-md mt-2">
              Your artisanal pre-order <strong className="text-brand-cocoa font-mono">{orderResult.id}</strong> has been secured in our baking queue.
            </p>
          </div>

          {/* Quick tracker visualization */}
          <div className="bg-brand-light-peach/40 border border-brand-peach/15 rounded-2xl p-5 text-left space-y-4">
            <h4 className="font-serif text-sm font-bold text-brand-cocoa border-b border-brand-peach/15 pb-2">Pre-Order Schedule</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-brand-cocoa/85">
              <div>
                <span className="text-brand-cocoa/50 block font-mono uppercase tracking-wider text-[10px]">Date Scheduled</span>
                <strong className="text-sm font-serif text-brand-cocoa">
                  {new Date(orderResult.preorder.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </strong>
              </div>
              <div>
                <span className="text-brand-cocoa/50 block font-mono uppercase tracking-wider text-[10px]">Time window</span>
                <strong className="text-sm font-serif text-brand-cocoa">{orderResult.preorder.timeSlot}</strong>
              </div>
              <div>
                <span className="text-brand-cocoa/50 block font-mono uppercase tracking-wider text-[10px]">Order Type</span>
                <strong className="text-sm uppercase text-brand-cocoa flex items-center space-x-1.5 mt-0.5">
                  {orderResult.preorder.type === 'delivery' ? (
                    <>
                      <Truck className="w-4 h-4 text-brand-honey" />
                      <span>Home Delivery (Lahore)</span>
                    </>
                  ) : (
                    <>
                      <MapPin className="w-4 h-4 text-brand-honey" />
                      <span>Self-Pickup</span>
                    </>
                  )}
                </strong>
              </div>
              <div>
                <span className="text-brand-cocoa/50 block font-mono uppercase tracking-wider text-[10px]">Selected Address</span>
                <strong className="text-sm text-brand-cocoa">{orderResult.preorder.address}</strong>
              </div>
            </div>
          </div>

          {/* Sourdough preparation progress */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-semibold text-brand-cocoa/80 px-1">
              <span>Baking Queue: Preparing Starter</span>
              <span>Pending Confirmation</span>
            </div>
            <div className="h-2 w-full bg-brand-peach/20 rounded-full overflow-hidden">
              <div className="h-full w-[25%] bg-brand-honey rounded-full animate-pulse"></div>
            </div>
            <p className="text-[10px] text-brand-cocoa/50 text-left font-mono">
              Note: Sourdough preparation begins 36 hours before delivery.
            </p>
          </div>

          {/* Invoice copy / WhatsApp dispatch */}
          <div className="border border-brand-peach/30 rounded-2xl p-6 bg-brand-light-peach/20 space-y-5 text-left">
            <h4 className="font-serif text-base font-bold text-brand-cocoa flex items-center space-x-2">
              <MessageCircle className="w-5 h-5 text-green-500 fill-green-100" />
              <span>Submit to WhatsApp for Fast Confirmation</span>
            </h4>
            <p className="text-xs text-brand-cocoa/70 leading-relaxed">
              In Pakistan, microbakeries coordinate fast baking details on WhatsApp. Copy your order invoice below and send it to Irha with a single click!
            </p>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => handleWhatsAppShare(orderResult)}
                className="flex-1 inline-flex items-center justify-center py-3 px-5 rounded-xl bg-green-500 hover:bg-green-600 text-white font-bold text-sm transition-all duration-300 shadow-xs cursor-pointer space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send via WhatsApp</span>
              </button>

              <button
                onClick={() => handleCopyInvoice(orderResult)}
                className="inline-flex items-center justify-center py-3 px-5 rounded-xl border border-brand-cocoa/20 hover:bg-brand-peach/10 text-brand-cocoa font-bold text-sm transition-all duration-300 cursor-pointer space-x-2"
              >
                {copiedInvoice ? (
                  <>
                    <Check className="w-5 h-5 text-emerald-500" />
                    <span>Copied Invoice!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5" />
                    <span>Copy Text Invoice</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => {
                onClearCart();
                onBackToShop();
              }}
              className="py-3 px-6 rounded-xl bg-brand-cocoa hover:bg-brand-honey text-white text-sm font-semibold transition-colors duration-300"
            >
              Back to Bakery Shop
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Back link */}
      <button
        onClick={onBackToShop}
        className="inline-flex items-center space-x-2 text-brand-cocoa/80 hover:text-brand-honey transition-colors text-sm font-medium mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Bakery Shop</span>
      </button>

      <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
        {/* Left column: Checkout Details Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Contact details */}
            <div className="bg-white p-6 rounded-2xl border border-brand-peach/30 shadow-2xs space-y-4">
              <h3 className="font-serif text-lg text-brand-cocoa font-bold border-b border-brand-peach/15 pb-2">
                1. Customer Contact Details
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs uppercase font-mono tracking-wider text-brand-cocoa/60 font-semibold">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-xl border border-brand-peach/25 bg-brand-light-peach/20 text-brand-cocoa text-sm focus:outline-hidden focus:border-brand-honey transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs uppercase font-mono tracking-wider text-brand-cocoa/60 font-semibold">
                    Phone Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0300 1234567"
                    className="w-full px-4 py-3 rounded-xl border border-brand-peach/25 bg-brand-light-peach/20 text-brand-cocoa text-sm focus:outline-hidden focus:border-brand-honey transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs uppercase font-mono tracking-wider text-brand-cocoa/60 font-semibold">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@gmail.com"
                  className="w-full px-4 py-3 rounded-xl border border-brand-peach/25 bg-brand-light-peach/20 text-brand-cocoa text-sm focus:outline-hidden focus:border-brand-honey transition-colors"
                />
              </div>
            </div>

            {/* Delivery vs Pickup */}
            <div className="bg-white p-6 rounded-2xl border border-brand-peach/30 shadow-2xs space-y-4">
              <h3 className="font-serif text-lg text-brand-cocoa font-bold border-b border-brand-peach/15 pb-2">
                2. Select Pre-Order Option
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setType('pickup')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200 ${
                    type === 'pickup'
                      ? 'bg-brand-light-peach border-brand-honey text-brand-cocoa font-semibold shadow-xs'
                      : 'bg-white border-brand-peach/20 text-brand-cocoa/60 hover:bg-brand-light-peach/20'
                  }`}
                >
                  <MapPin className="w-6 h-6 mb-2 text-brand-honey" />
                  <span className="text-xs uppercase font-mono tracking-wider">Self-Pickup</span>
                  <span className="text-[10px] text-brand-cocoa/50 mt-1">Free (Lahore)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setType('delivery')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200 ${
                    type === 'delivery'
                      ? 'bg-brand-light-peach border-brand-honey text-brand-cocoa font-semibold shadow-xs'
                      : 'bg-white border-brand-peach/20 text-brand-cocoa/60 hover:bg-brand-light-peach/20'
                  }`}
                >
                  <Truck className="w-6 h-6 mb-2 text-brand-honey" />
                  <span className="text-xs uppercase font-mono tracking-wider">Home Delivery</span>
                  <span className="text-[10px] text-brand-cocoa/50 mt-1">PKR 300 flat rate</span>
                </button>
              </div>

              {type === 'delivery' && (
                <div className="space-y-1.5 pt-2 animate-fade-in">
                  <label className="block text-xs uppercase font-mono tracking-wider text-brand-cocoa/60 font-semibold">
                    Delivery Address in Lahore *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter street address, building, apartment number, and area coordinates..."
                    className="w-full px-4 py-3 rounded-xl border border-brand-peach/25 bg-brand-light-peach/20 text-brand-cocoa text-sm focus:outline-hidden focus:border-brand-honey transition-colors resize-none"
                  />
                </div>
              )}
            </div>

            {/* Embedded pre-order calendar */}
            <PreOrderCalendar
              selectedDate={date}
              onDateChange={setDate}
              timeSlot={timeSlot}
              onTimeSlotChange={setTimeSlot}
            />

            {/* Special notes */}
            <div className="bg-white p-6 rounded-2xl border border-brand-peach/30 shadow-2xs space-y-4">
              <h3 className="font-serif text-lg text-brand-cocoa font-bold border-b border-brand-peach/15 pb-2">
                3. Additional Notes (Optional)
              </h3>
              <div className="space-y-1.5">
                <label className="block text-xs uppercase font-mono tracking-wider text-brand-cocoa/60 font-semibold">
                  Special Instructions / Gift Message
                </label>
                <textarea
                  rows={3}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Need a custom name on your customized brownie slab? Allergy notifications or delivery gates coordinates?"
                  className="w-full px-4 py-3 rounded-xl border border-brand-peach/25 bg-brand-light-peach/20 text-brand-cocoa text-sm focus:outline-hidden focus:border-brand-honey transition-colors resize-none"
                />
              </div>
            </div>

            {/* Confirm button */}
            <button
              type="submit"
              disabled={isSubmitting || !date}
              className={`w-full inline-flex items-center justify-center py-4 px-6 rounded-xl bg-brand-cocoa hover:bg-brand-honey text-white font-semibold text-base transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 space-x-2 cursor-pointer ${
                isSubmitting ? 'opacity-85 cursor-not-allowed' : ''
              }`}
            >
              <Send className="w-5 h-5 animate-pulse" />
              <span>{isSubmitting ? 'Securing Baking Slot...' : 'Place Pre-Order'}</span>
            </button>
          </form>
        </div>

        {/* Right column: Order Summary Card */}
        <div className="lg:col-span-5 mt-12 lg:mt-0 sticky top-28">
          <div className="bg-white rounded-2xl border border-brand-peach/30 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-brand-light-peach/45 border-b border-brand-peach/15">
              <h3 className="font-serif text-base font-bold text-brand-cocoa">Your Pre-Order Summary</h3>
            </div>

            <div className="p-6 space-y-6">
              {/* Product items */}
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-start text-xs">
                    <div className="space-y-0.5 flex-1 min-w-0 pr-4">
                      <h4 className="font-serif font-bold text-brand-cocoa truncate">{item.product.name}</h4>
                      <p className="text-brand-cocoa/50 font-mono">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-mono font-semibold text-brand-cocoa text-right">
                      {formatPKR(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Total calculations */}
              <div className="border-t border-brand-peach/20 pt-4 space-y-2">
                <div className="flex justify-between text-xs text-brand-cocoa/75">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatPKR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-xs text-brand-cocoa/75">
                  <span>Pre-order Option</span>
                  <span className="font-serif font-medium">{type === 'delivery' ? 'Home Delivery' : 'Self-Pickup'}</span>
                </div>
                <div className="flex justify-between text-xs text-brand-cocoa/75">
                  <span>Delivery Fee</span>
                  <span className="font-mono">{formatPKR(deliveryFee)}</span>
                </div>

                <div className="border-t border-brand-peach/15 pt-3 flex justify-between items-center">
                  <span className="font-serif text-sm font-bold text-brand-cocoa">Total (PKR)</span>
                  <span className="font-mono text-xl font-bold text-brand-honey">{formatPKR(total)}</span>
                </div>
              </div>

              {/* Pre-order terms notice */}
              <div className="bg-brand-light-peach/55 border border-brand-peach/20 p-4 rounded-xl text-center space-y-1">
                <p className="text-[10px] uppercase font-mono tracking-widest text-brand-honey font-bold">Important Notice</p>
                <p className="text-[11px] text-brand-cocoa/75 leading-relaxed">
                  No payment is captured immediately. This secures your baking date. Irha will contact you on WhatsApp/Phone to confirm delivery details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
