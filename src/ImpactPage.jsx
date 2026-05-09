import React from 'react';
import { Factory, Droplet, Flame, Recycle, Sprout, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import './Impact.css';

export default function ImpactPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="impact-container">
      {/* Destruction Section */}
      <div className="impact-section dark-section">
        <motion.div 
          className="impact-content grid-layout"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="text-block" variants={itemVariants}>
            <h1 className="glitch-text">The Hidden Cost of Fast Fashion</h1>
            <p>
              Every second, a garbage truck full of textiles is landfilled or burned. 
              Synthetic fabrics like polyester and nylon are plastic—they take hundreds 
              of years to decompose, leaking microplastics into our oceans and food chain.
            </p>
            <p>
              The consequences of this hyper-consumption are disproportionately felt across the Global South. In places like the Atacama Desert in Chile and the Kantamanto market in Ghana, massive mountains of discarded Western clothing suffocate the local ecosystems. These regions have become the world's dumping grounds, forced to manage millions of tons of synthetic garments that can neither be resold nor safely decomposed.
            </p>
            <p>
              Meanwhile, the production phase ravages water ecosystems in South Asia. Rivers such as the Buriganga in Bangladesh and the Citarum in Indonesia are heavily polluted by untreated toxic wastewater from garment dyeing factories. Local communities who rely on these waterways for drinking, bathing, and farming are subjected to devastating health crises, all to maintain the artificially low prices of fast fashion.
            </p>
            <p>
              Beyond the environmental catastrophe, there is a profound human cost. Garment workers in developing nations endure grueling hours in unsafe facilities for wages that barely cover basic survival. The relentless demand for cheap, disposable clothing relies on this systemic exploitation, turning a blind eye to the suffering embedded in every synthetic thread.
            </p>
          </motion.div>

          <motion.div className="stats-grid" variants={containerVariants}>
            <motion.div className="stat-card negative" variants={itemVariants}>
              <Factory size={48} color="#ff4444" />
              <h3>10%</h3>
              <p>Of Global Carbon Emissions</p>
            </motion.div>
            <motion.div className="stat-card negative" variants={itemVariants}>
              <Droplet size={48} color="#ff4444" />
              <h3>20%</h3>
              <p>Of Global Wastewater</p>
            </motion.div>
            <motion.div className="stat-card negative" variants={itemVariants}>
              <Flame size={48} color="#ff4444" />
              <h3>500k</h3>
              <p>Tons of Microfibers into Oceans</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Hope/Solution Section */}
      <div className="impact-section light-section">
        <motion.div 
          className="impact-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="solution-header" variants={itemVariants}>
            <Sprout size={64} color="#6B8E23" />
            <h2>How We Change the Narrative</h2>
            <p>
              At Leaf & Loom, we've broken up with synthetic fibers. We are weaving a new paradigm where nature and fashion exist in harmony.
            </p>
          </motion.div>

          <div className="timeline">
            <motion.div className="timeline-item" variants={itemVariants}>
              <div className="icon-wrapper"><Recycle size={32} /></div>
              <div className="timeline-content">
                <h3>100% Circular Ecosystem</h3>
                <p>We use post-consumer recycled materials and organic fibers. When you're done, send it back, and we'll reincarnate it.</p>
              </div>
            </motion.div>
            
            <motion.div className="timeline-item right" variants={itemVariants}>
              <div className="icon-wrapper"><Droplet size={32} /></div>
              <div className="timeline-content">
                <h3>Zero Toxic Runoff</h3>
                <p>By exclusively using natural dyes and closed-loop water systems, we guarantee zero hazardous chemicals enter our waterways.</p>
              </div>
            </motion.div>
            
            <motion.div className="timeline-item" variants={itemVariants}>
              <div className="icon-wrapper"><Heart size={32} /></div>
              <div className="timeline-content">
                <h3>Built to Outlast Trends</h3>
                <p>Fast fashion thrives on disposal. We craft timeless silhouttes and unmatched durability so you buy less and wear longer.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}