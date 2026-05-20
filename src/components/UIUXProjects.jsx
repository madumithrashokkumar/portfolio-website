import { motion } from 'framer-motion';

const projects = [
  { id: 1, title: 'Home Page', category: 'Web Design', image: '/Projects/Home page.png' },
  { id: 2, title: 'Checkout Page', category: 'Web Design', image: '/Projects/Checkout page.png' },
  { id: 3, title: 'Success Screen', category: 'UI Design', image: '/Projects/Success screen.png' },
  { id: 4, title: 'Screenshot', category: 'UI Design', image: '/Projects/Screenshot 2026-05-14 200502.png' },
  { id: 5, title: 'Project Design', category: 'UI/UX', image: '/Projects/file_0000000032dc71faac0afa061a484390.png' },
];

export default function UIUXProjects() {
  return (
    <section id="uiux" className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-brown text-sm font-medium tracking-widest uppercase">Portfolio</span>
          <h2 className="text-4xl font-bold text-black mt-2">UI/UX Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="aspect-square rounded-2xl mb-4 overflow-hidden relative bg-beige">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-black group-hover:text-brown transition-colors">
                {project.title}
              </h3>
              <p className="text-black/50 text-sm">{project.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}