import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 bg-beige/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="order-2 md:order-1">
            <span className="text-brown text-sm font-medium tracking-widest uppercase">About Me</span>
            <h2 className="text-4xl font-bold text-black mt-2 mb-6">
              Designer who loves creating meaningful experiences
            </h2>
            <p className="text-black/70 text-lg leading-relaxed mb-6">
              I'm a passionate designer specializing in UI/UX, branding, and visual storytelling. 
              I believe great design is not just about aesthetics—it's about solving problems 
              and creating memorable experiences that connect with people.
            </p>
            <p className="text-black/70 text-lg leading-relaxed">
              With a keen eye for detail and a love for clean, elegant design, I help brands 
              communicate their story through compelling visuals and intuitive interfaces.
            </p>
            
            <div className="flex gap-6 mt-8">
              <div className="text-center">
                <span className="block text-3xl font-bold text-brown">2+</span>
                <span className="text-black/60 text-sm">Years Experience</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-bold text-brown">50+</span>
                <span className="text-black/60 text-sm">Projects Completed</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-bold text-brown">30+</span>
                <span className="text-black/60 text-sm">Happy Clients</span>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-brown/20 rounded-3xl transform rotate-6" />
              <img 
                src="/IMG-20250317-WA0019.jpg" 
                alt="Profile" 
                className="absolute inset-0 w-full h-full object-cover rounded-3xl"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}