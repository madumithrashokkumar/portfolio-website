import { motion } from 'framer-motion';

const posters = [
  { id: 1, title: "Mani's Dum Biriyani", type: 'Video', video: '/Poster/11038.mp4' },
  { id: 2, title: 'Burger', type: 'Video', video: '/Poster/VID-20260514-WA0022.mp4' },
];

export default function Posters() {
  return (
    <section id="posters" className="py-24 bg-beige/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-brown text-sm font-medium tracking-widest uppercase">Design</span>
          <h2 className="text-4xl font-bold text-black mt-2">Posters</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posters.map((poster, index) => (
            <motion.div
              key={poster.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="cursor-pointer"
            >
              <div className="aspect-[3/4] rounded-xl mb-4 overflow-hidden bg-black">
                <video 
                  src={poster.video}
                  className="w-full h-full object-cover"
                  controls
                  autoPlay
                  loop
                  muted
                />
              </div>
              <h3 className="text-xl font-semibold text-black">{poster.title}</h3>
              <p className="text-black/50 text-sm">{poster.type}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}