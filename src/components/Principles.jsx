import { motion } from 'framer-motion';
import principles from '../data/principles';

export default function Principles() {
  return (
    <section id="principles" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">What We Stand For</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary dark:text-white mt-2">
            Our Core Principles
          </h2>
          <p className="text-textLight/70 dark:text-textDark/70 mt-3 max-w-xl mx-auto">
            Six pillars that guide every decision we make for the people of this nation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {principles.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.04, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                className="bg-bgLight dark:bg-gray-800 rounded-2xl p-6 cursor-default group transition-all duration-300 border border-transparent hover:border-primary/20"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white text-2xl" />
                </div>
                <h3 className="font-heading font-bold text-xl text-primary dark:text-white mb-2">
                  {p.title}
                </h3>
                <p className="text-textLight/70 dark:text-textDark/70 text-sm leading-relaxed">
                  {p.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
