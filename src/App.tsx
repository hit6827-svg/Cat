import { motion } from 'motion/react';
import { Coffee, MapPin, Clock, Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-[#5A5A40] selection:text-white">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 p-6 md:p-10 flex justify-between items-center text-white mix-blend-difference">
        <div className="font-serif text-2xl tracking-widest uppercase">Lumina</div>
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest">
          <a href="#menu" className="hover:opacity-70 transition-opacity">Menu</a>
          <a href="#about" className="hover:opacity-70 transition-opacity">Our Story</a>
          <a href="#visit" className="hover:opacity-70 transition-opacity">Visit</a>
        </div>
        <button className="md:hidden">
          <div className="w-6 h-px bg-white mb-1.5"></div>
          <div className="w-6 h-px bg-white mb-1.5"></div>
          <div className="w-4 h-px bg-white"></div>
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop" 
            alt="Cafe interior" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-6xl md:text-8xl lg:text-9xl font-light mb-6"
          >
            Artisan <span className="italic">Coffee</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-lg md:text-xl font-light tracking-widest uppercase max-w-xl mx-auto"
          >
            Crafted with intention. Served with warmth.
          </motion.p>
        </div>
      </section>

      {/* Intro Section */}
      <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
              A sanctuary for the <span className="italic text-[#5A5A40]">senses</span>.
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed font-light">
              At Lumina, we believe that coffee is more than a beverage—it's a ritual. 
              Sourced from sustainable farms and roasted in-house, every cup tells a story 
              of dedication and craft.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed font-light">
              Our space is designed to be your third place. Whether you're seeking quiet focus, 
              meaningful conversation, or simply a moment of pause, you'll find it here.
            </p>
            <button className="group flex items-center space-x-3 text-[#5A5A40] uppercase tracking-widest text-sm font-medium">
              <span>Read our story</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-t-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1975&auto=format&fit=crop" 
                alt="Pouring coffee" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-full overflow-hidden border-8 border-[#f5f5f0] hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1974&auto=format&fit=crop" 
                alt="Coffee beans" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Highlight */}
      <section id="menu" className="py-24 bg-[#2c2c24] text-[#f5f5f0]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl md:text-6xl mb-4">Curated <span className="italic text-[#a3a380]">Offerings</span></h2>
            <p className="tracking-widest uppercase text-sm opacity-70">Simple, refined, exceptional</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Espresso",
                desc: "Our signature blend with notes of dark chocolate and cherry.",
                price: "$3.50"
              },
              {
                title: "Pour Over",
                desc: "Single-origin beans brewed to highlight their unique terroir.",
                price: "$5.00"
              },
              {
                title: "Cortado",
                desc: "Equal parts espresso and steamed milk for perfect balance.",
                price: "$4.25"
              },
              {
                title: "Matcha Latte",
                desc: "Ceremonial grade matcha from Uji, Japan, lightly sweetened.",
                price: "$5.50"
              },
              {
                title: "Cardamom Bun",
                desc: "Freshly baked daily, infused with aromatic cardamom.",
                price: "$4.50"
              },
              {
                title: "Almond Croissant",
                desc: "Flaky, buttery pastry filled with rich almond frangipane.",
                price: "$5.00"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border-b border-white/10 pb-6"
              >
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-serif text-2xl">{item.title}</h3>
                  <span className="font-mono text-sm opacity-70">{item.price}</span>
                </div>
                <p className="font-light opacity-70 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 text-center">
            <button className="px-8 py-4 border border-[#f5f5f0] rounded-full uppercase tracking-widest text-sm hover:bg-[#f5f5f0] hover:text-[#2c2c24] transition-colors duration-300">
              View Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* Visit Section */}
      <section id="visit" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-square md:aspect-auto md:h-full bg-gray-200 rounded-3xl overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1525610553991-2bede1a236e2?q=80&w=2070&auto=format&fit=crop" 
              alt="Cafe exterior" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-4xl md:text-5xl mb-12">Join us for a <span className="italic text-[#5A5A40]">cup</span>.</h2>
            
            <div className="space-y-10">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-[#5A5A40] mt-1 flex-shrink-0" />
                <div>
                  <h3 className="uppercase tracking-widest text-sm font-semibold mb-2">Location</h3>
                  <p className="font-light text-gray-600">123 Artisan Way<br/>Portland, OR 97204</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-[#5A5A40] mt-1 flex-shrink-0" />
                <div>
                  <h3 className="uppercase tracking-widest text-sm font-semibold mb-2">Hours</h3>
                  <p className="font-light text-gray-600">
                    Mon - Fri: 7am - 6pm<br/>
                    Sat - Sun: 8am - 5pm
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Coffee className="w-6 h-6 text-[#5A5A40] mt-1 flex-shrink-0" />
                <div>
                  <h3 className="uppercase tracking-widest text-sm font-semibold mb-2">Contact</h3>
                  <p className="font-light text-gray-600">hello@luminacafe.com<br/>(555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a15] text-[#f5f5f0] py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="font-serif text-2xl tracking-widest uppercase mb-6 md:mb-0">Lumina</div>
          
          <div className="flex space-x-6 mb-6 md:mb-0">
            <a href="#" className="hover:text-[#a3a380] transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-[#a3a380] transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-[#a3a380] transition-colors"><Facebook className="w-5 h-5" /></a>
          </div>
          
          <div className="text-sm font-light opacity-50">
            &copy; {new Date().getFullYear()} Lumina Cafe. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
