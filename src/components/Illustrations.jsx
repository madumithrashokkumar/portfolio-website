import { motion } from 'framer-motion';

const illustrations = [
  { id: 1, title: 'Character Art', image: '/Illustration/kaviya akka.png' },
  { id: 2, title: 'Digital Art', image: '/Illustration/5047.jpg' },
  { id: 3, title: 'Vector Art', image: '/Illustration/11018.jpg' },
];

export default function Illustrations() {
  return (
    <section id="illustrations" className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-brown text-sm font-medium tracking-widest uppercase">Artwork</span>
          <h2 className="text-4xl font-bold text-black mt-2">Illustrations</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {illustrations.map((illust, index) => (
            <motion.div
              key={illust.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] rounded-2xl mb-4 overflow-hidden relative bg-beige">
                <img 
                  src={illust.image} 
                  alt={illust.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-cream/90 px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-black text-sm font-medium">{illust.title}</span>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-black">{illust.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}