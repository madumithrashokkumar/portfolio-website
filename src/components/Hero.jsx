import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-beige to-cream/50" />
      
      <div className="absolute top-20 left-10 w-32 h-32 bg-brown/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-brown/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-6 text-center z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-brown font-medium mb-4 tracking-widest uppercase text-sm"
        >
          Creative Designer
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-5xl md:text-7xl font-bold text-black mb-6"
        >
          Crafting{' '}
          <span className="text-brown">Digital</span>
          <br />
          Experiences
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-black/70 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          UI/UX Designer • Logo Designer • Illustrator • Poster Designer
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex gap-4 justify-center"
        >
          <a
            href="#uiux"
            className="px-8 py-3 bg-black text-cream font-medium rounded-full hover:bg-brown transition-colors"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-black text-black font-medium rounded-full hover:bg-black hover:text-cream transition-colors"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-black/40 rounded-full flex justify-center"
        >
          <div className="w-1 h-3 bg-black/40 rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>
  );
}