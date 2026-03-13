/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  Utensils, 
  Mail,
  ChefHat, 
  Leaf, 
  Star,
  ChevronRight
} from 'lucide-react';

const COLORS = {
  red: '#8B0000',
  gold: '#FFD700',
  dark: '#2D1B08',
  green: '#22543D',
};

const DosaItem = ({ name, description, image }: { name: string, description: string, image: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-brand-gold/50 transition-colors group"
  >
    <div className="h-48 overflow-hidden relative">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="p-5">
      <h3 className="text-xl font-bold text-brand-gold mb-2">{name}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const FireBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0a0502]">
      {/* Intense Base Flickering Glow */}
      <motion.div 
        animate={{ 
          opacity: [0.5, 0.9, 0.6, 1, 0.5],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-brand-red/30 via-brand-red/10 to-transparent" 
      />
      
      {/* Flame Tongues - Rising flickering shapes */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`flame-${i}`}
          animate={{ 
            height: ['20vh', '40vh', '25vh', '45vh', '20vh'],
            opacity: [0.1, 0.3, 0.15, 0.35, 0.1],
            x: [0, 10, -10, 5, 0],
          }}
          transition={{ 
            duration: 3 + Math.random() * 2, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: i * 0.5
          }}
          className="absolute bottom-0 w-32 bg-gradient-to-t from-brand-red/40 to-transparent blur-3xl"
          style={{ left: `${(i * 15)}%` }}
        />
      ))}

      {/* High-Intensity Embers - Increased count to 120 */}
      {[...Array(120)].map((_, i) => (
        <motion.div
          key={`ember-${i}`}
          initial={{ 
            opacity: 0, 
            y: '110vh', 
            x: `${Math.random() * 100}vw`,
            scale: Math.random() * 0.7 + 0.1
          }}
          animate={{ 
            opacity: [0, 1, 0.6, 1, 0],
            y: '-20vh',
            x: `${(Math.random() * 100)}vw`,
            rotate: Math.random() * 720
          }}
          transition={{ 
            duration: Math.random() * 6 + 3, // Faster rising
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 15,
            opacity: {
              times: [0, 0.1, 0.4, 0.8, 1],
              duration: Math.random() * 6 + 3
            }
          }}
          className="absolute w-1 h-1 bg-brand-gold rounded-full"
          style={{
            filter: 'blur(0.4px)',
            boxShadow: i % 4 === 0 
              ? '0 0 12px #FF4500, 0 0 24px #FF0000' 
              : '0 0 8px #FFD700, 0 0 16px #8B0000'
          }}
        />
      ))}

      {/* Swirling Smoke/Ash */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`smoke-${i}`}
          initial={{ 
            opacity: 0, 
            y: '110vh', 
            x: `${Math.random() * 100}vw`,
            scale: Math.random() * 3 + 1
          }}
          animate={{ 
            opacity: [0, 0.2, 0],
            y: '-30vh',
            x: `${(Math.random() * 100)}vw`,
            rotate: i % 2 === 0 ? 360 : -360
          }}
          transition={{ 
            duration: Math.random() * 12 + 8,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10
          }}
          className="absolute w-24 h-24 bg-black/50 rounded-full blur-[50px]"
        />
      ))}

      {/* Heat Distortion Waves */}
      <motion.div 
        animate={{ 
          opacity: [0.15, 0.3, 0.15],
          scale: [1, 1.25, 1],
          x: [-50, 50, -50],
          y: [0, -40, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-40 -left-40 w-[1000px] h-[1000px] bg-brand-red/20 rounded-full blur-[180px]"
      />
      <motion.div 
        animate={{ 
          opacity: [0.1, 0.2, 0.1],
          scale: [1, 1.4, 1],
          x: [50, -50, 50],
          y: [0, -50, 0]
        }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-60 -right-40 w-[1200px] h-[1200px] bg-brand-gold/15 rounded-full blur-[220px]"
      />
      
      {/* Central Blazing Core */}
      <motion.div 
        animate={{ 
          opacity: [0.1, 0.2, 0.1],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-80 left-1/2 -translate-x-1/2 w-[1400px] h-[800px] bg-brand-red/15 rounded-full blur-[250px]"
      />
    </div>
  );
};

export default function App() {
  const [showAddress, setShowAddress] = useState(false);
  return (
    <div className="min-h-screen bg-brand-dark selection:bg-brand-gold selection:text-brand-dark relative">
      <FireBackground />
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-brand-dark/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center border-2 border-brand-gold">
              <Flame className="text-brand-gold w-6 h-6" />
            </div>
            <span className="text-xl font-display font-bold tracking-tight text-brand-gold">NaatuKaram</span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#menu" className="hover:text-brand-gold transition-colors">Menu</a>
            <a href="#about" className="hover:text-brand-gold transition-colors">Our Story</a>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand-red text-brand-gold px-5 py-2 rounded-full text-sm font-bold border border-brand-gold/30 shadow-lg shadow-brand-red/20"
          >
            Opening Soon
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-4 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-20">
          <div className="absolute top-20 left-10 w-64 h-64 bg-brand-red rounded-full blur-[120px]" />
          <div className="absolute bottom-20 right-10 w-64 h-64 bg-brand-gold rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-red/20 text-brand-gold px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-brand-gold/20">
              <Flame className="text-brand-gold w-3 h-3 fill-current" />
              Opening Soon in Gachibowli
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
              The Soul of <span className="text-brand-gold">Spicy</span> <br />
              Rayalaseema <span className="text-brand-gold italic underline decoration-brand-red underline-offset-8">Dosa</span>
            </h1>
            <p className="text-lg text-gray-400 mb-10 max-w-lg leading-relaxed">
              Experience the fiery passion of NaatuKaram. Hand-crafted dosas served with our signature Erra Karam (Red Chili Paste) and authentic Rayalaseema spices. Just like Amma makes it.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setShowAddress(!showAddress)}
                className="bg-brand-gold text-brand-dark px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-white transition-colors min-w-[200px] justify-center shadow-lg shadow-brand-gold/20"
              >
                {showAddress ? "Gachibowli, Hyderabad" : "View Address"}
              </button>
            </div>
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative z-10"
            >
              <img 
                src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/RX_THUMBNAIL/IMAGES/VENDOR/2024/7/25/cdf20e6a-7b2e-4ab1-8f3a-018772d59448_929483.jpg" 
                alt="NaatuKaram Dosa" 
                className="rounded-[2rem] shadow-2xl border-4 border-brand-gold/20 dosa-shadow"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Flame className="text-orange-600 w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase">Spice Level</p>
                  <p className="text-brand-dark font-bold">Extra Hot 🔥</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-6 -left-6 bg-brand-green p-4 rounded-2xl shadow-xl border border-white/10 flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Leaf className="text-white w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-white/60 font-bold uppercase">Freshness</p>
                  <p className="text-white font-bold">100% Organic</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Decorative Chutney Bowls (Abstract) */}
            <div className="absolute top-1/2 -right-12 w-24 h-24 bg-brand-red/30 rounded-full blur-2xl -z-10" />
            <div className="absolute bottom-0 -left-12 w-32 h-32 bg-brand-gold/20 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          {[
              { icon: ChefHat, title: "Traditional Recipe", desc: "Authentic Rayalaseema spices and age-old fermentation techniques." },
              { icon: Utensils, title: "Hand-Crafted", desc: "Every dosa is spread by hand to achieve that perfect golden crisp." },
              { icon: Flame, title: "Spicy Karam", desc: "Our signature Erra Karam that brings the heat of Rayalaseema." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl border border-white/5 hover:bg-white/5 transition-colors"
            >
              <div className="w-14 h-14 bg-brand-red/20 rounded-2xl flex items-center justify-center mb-6">
                <feature.icon className="text-brand-gold w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="relative z-10 py-24 px-4 bg-brand-dark/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Signature <span className="text-brand-gold">Dosas</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">From the classic plain to the fiery NaatuKaram Special, we have something for every spice palate.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <DosaItem 
              name="Erra Karam Dosa" 
              description="The pride of Rayalaseema. Crispy dosa spread with fiery red chili-onion paste and a touch of ghee." 
              image="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80"
            />
            <DosaItem 
              name="Ghee Karam Roast" 
              description="Roasted to perfection with pure desi ghee and our secret Rayalaseema karam podi." 
              image="https://www.babaitiffins.com/wp-content/uploads/2023/08/Ghee-Karam-dosa-768x513.jpg"
            />
            <DosaItem 
              name="Ghee Karam Idli" 
              description="Soft, fluffy steamed idlis tossed in aromatic ghee and fiery karam podi. A Rayalaseema breakfast staple." 
              image="https://www.babaitiffins.com/wp-content/uploads/2025/01/Ghee-Karam-Idli-2pcs-1-768x512.jpg"
            />
            <DosaItem 
              name="Uggani Bajji" 
              description="Traditional puffed rice upma served with crispy, golden-fried mirchi bajjis. The ultimate comfort combo." 
              image="https://www.spiceindia.nl/images/uggani-bajji.png"
            />
          </div>
        </div>
      </section>

      {/* Chutney Animation Section */}
      <section className="relative z-10 py-24 bg-brand-red/5 backdrop-blur-sm relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="flex gap-4 mb-8">
              {[
                { color: 'bg-red-700', name: 'Red Chilli' },
                { color: 'bg-pink-100', name: 'Onion' },
                { color: 'bg-white', name: 'Garlic' }
              ].map((c, i) => (
                <motion.div 
                  key={i}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className={`w-16 h-16 ${c.color} rounded-full border-4 border-brand-dark shadow-lg`} />
                  <span className="text-xs font-bold uppercase tracking-tighter">{c.name}</span>
                </motion.div>
              ))}
            </div>
            <h2 className="text-4xl font-bold mb-6">The Magic of <span className="text-brand-red">Erra Karam</span></h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              In Rayalaseema, the secret is the Karam. Our Erra Karam is a fiery blend of sun-dried Guntur chilies, onions, and garlic, stone-ground to perfection. It's not just a spice; it's an emotion.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-brand-gold">
                <div className="w-2 h-2 bg-brand-gold rounded-full" />
                <span>Stone-ground for authentic texture</span>
              </li>
              <li className="flex items-center gap-3 text-brand-gold">
                <div className="w-2 h-2 bg-brand-gold rounded-full" />
                <span>Zero preservatives or artificial colors</span>
              </li>
              <li className="flex items-center gap-3 text-brand-gold">
                <div className="w-2 h-2 bg-brand-gold rounded-full" />
                <span>Seasonal ingredients for peak flavor</span>
              </li>
            </ul>
          </div>
          <div className="order-1 lg:order-2 relative">
             <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-dashed border-brand-gold/20 rounded-full"
             />
              <img 
               src="https://365spicery.com/cdn/shop/articles/WhatsApp_Image_2025-01-30_at_12.01.04_PM.jpg?v=1738218682&width=1280" 
               alt="Authentic Rayalaseema Spices" 
               className="rounded-full w-full aspect-square object-cover border-8 border-brand-dark relative z-10 shadow-2xl"
               referrerPolicy="no-referrer"
              />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/5 text-center bg-brand-dark/80 backdrop-blur-sm">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-8 h-8 bg-brand-red rounded-full flex items-center justify-center border border-brand-gold">
            <Flame className="text-brand-gold w-4 h-4" />
          </div>
          <span className="text-lg font-display font-bold text-brand-gold">NaatuKaram Dosa</span>
        </div>
        <p className="text-gray-500 text-sm mb-4">© 2026 NaatuKaram Dosa. All rights reserved.</p>
        <div className="flex items-center justify-center gap-2 text-gray-400 hover:text-brand-gold transition-colors mb-4">
          <Mail className="w-4 h-4" />
          <a href="mailto:nattukaramdosa@gmail.com" className="text-sm">nattukaramdosa@gmail.com</a>
        </div>
        <p className="text-gray-600 text-xs italic">Authentic. Spicy. Rayalaseema.</p>
      </footer>
    </div>
  );
}
