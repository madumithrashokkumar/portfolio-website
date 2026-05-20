import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-black text-cream">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-brown-light text-sm font-medium tracking-widest uppercase">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">Let's Create Together</h2>
          <p className="text-cream/70 text-lg mb-10 max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Let's discuss how we can work together to bring your vision to life.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center mb-12">
            <a
              href="mailto:madpix419@gmail.com"
              className="px-8 py-4 bg-brown text-cream font-medium rounded-full hover:bg-brown-light transition-colors"
            >
              madpix419@gmail.com
            </a>
            <a
              href="tel:+918778279383"
              className="px-8 py-4 border-2 border-cream/30 text-cream font-medium rounded-full hover:border-cream transition-colors"
            >
              +91 8778279383
            </a>
          </div>

          <div className="flex justify-center gap-8">
            <a
              href="https://www.linkedin.com/in/madu-mithra-549356319"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/60 hover:text-brown-light transition-colors font-medium"
            >
              LinkedIn
            </a>
            <a
              href="https://www.behance.net/madumithraa712007"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/60 hover:text-brown-light transition-colors font-medium"
            >
              Behance
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}