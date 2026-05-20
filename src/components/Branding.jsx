import { motion } from 'framer-motion';

const logos = [
  { id: 1, name: 'Logo Design 1', image: '/Logo/11021.jpg' },
  { id: 2, name: 'Logo Design 2', image: '/Logo/11027.jpg' },
];

export default function Branding() {
  return (
    <section id="branding" className="py-24 bg-beige/20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-brown text-sm font-medium tracking-widest uppercase">Identity</span>
          <h2 className="text-4xl font-bold text-black mt-2">Logos Designed</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {logos.map((logo, index) => (
            <motion.div
              key={logo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              className="aspect-square rounded-xl cursor-pointer overflow-hidden bg-white"
            >
              <img 
                src={logo.image} 
                alt={logo.name}
                className="w-full h-full object-contain p-4"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}