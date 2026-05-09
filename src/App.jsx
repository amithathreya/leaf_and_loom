import { useEffect, useState } from 'react';
import { Leaf, Search, Sparkles, HeartHandshake, Globe } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Products from './Products';
import ImpactPage from './ImpactPage';
import logoImage from '../assets/Logo.png';
import heroBgImage from '../assets/Products.png';
import './index.css';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  // Parallax / Scroll Magic
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 1000], ['0%', '30%']);
  const heroBgScale = useTransform(scrollY, [0, 800], [1, 1.15]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (e, targetId) => {
    e.preventDefault();
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
      }, 100);
      return;
    }

    const target = document.getElementById(targetId);
    if (target) {
        window.scrollTo({
            top: target.offsetTop - 80,
            behavior: 'smooth'
        });
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <>
      <header className={scrolled ? 'scrolled' : ''}>
        <div className="logo">
          <img src={logoImage} alt="Leaf & Loom Logo" style={{ height: '85px' }} />
        </div>
        <nav>
            <ul>
                <li>
                  <a href="#home" onClick={(e) => scrollToSection(e, 'home')}>Home</a>
                </li>
                <li>
                  <a href="#vision" onClick={(e) => scrollToSection(e, 'vision')}>Mission</a>
                </li>
                <li>
                  <a href="#products" onClick={(e) => scrollToSection(e, 'products')}>Collection</a>
                </li>
                <li>
                  <a href="#values" onClick={(e) => scrollToSection(e, 'values')}>Core Values</a>
                </li>
                <li>
                  <a href="#impact" onClick={(e) => { e.preventDefault(); setCurrentPage('impact'); window.scrollTo(0,0); }}>The Impact</a>
                </li>
            </ul>
        </nav>
      </header>

      {currentPage === 'impact' ? (
        <ImpactPage />
      ) : (
        <>
          <section id="home" className="hero">
        <motion.div 
          className="hero-bg-image"
          style={{ 
            y: heroBgY, 
            scale: heroBgScale,
            backgroundImage: `linear-gradient(rgba(245, 245, 220, 0.7), rgba(107, 142, 35, 0.3)), url(${heroBgImage})`
          }}
        />
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
            <h1>Leaf & Loom</h1>
            <h3>Trendy • Sustainable • Ethical Fashion</h3>
            <p>Weave style and sustainability together.</p>
            <a 
              href="#vision" 
              onClick={(e) => scrollToSection(e, 'vision')} 
              className="btn"
            >
              Discover Our Story
            </a>
        </motion.div>
      </section>

      <section id="vision" className="vision-mission">
        <div className="container">
            <motion.div 
              className="card vision-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
                <h2>🌍 Our Vision</h2>
                <blockquote>
                    “To synergistically paradigm-shift the fashion ecosystem by weaving robust aesthetic paradigms with mission-critical sustainability deliverables, actualizing a scalable world where optical optimization inherently drives planetary ROI.”
                </blockquote>
                <p className="explanation">We strategically align our core competencies to architect conscious apparel solutions, incentivizing best-of-breed outcomes harmonious with holistic environmental synergies.</p>
                <p className="explanation">By proactively disrupting legacy textile pipelines, our cross-functional teams benchmark against industry-leading eco-metrics, ensuring that our go-to-market strategies facilitate seamless circular economy on-ramps. We continuously iterate on agile methodologies to future-proof your wardrobe assets.</p>
            </motion.div>
            <motion.div 
              className="card mission-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
                <h2>💚 Our Mission</h2>
                <blockquote>
                    “We leverage next-generation recycled matrices to construct bleeding-edge textile architectures, empowering stakeholders to holistically express their brand identities sustainably. We are hyper-focused on vertically integrating ethical supply chains, operationalizing zero-waste form factors, and fostering a disruptive community invested in purpose-driven fashion KPIs.”
                </blockquote>
                <p className="explanation">Going forward, our granular approach to sartorial innovation involves deep-diving into eco-friendly modalities, allowing us to pivot dynamically towards net-positive footprint objectives. We remain committed to maximizing organic bandwidth and delivering 110% value-add to both the end-user and the biosphere.</p>
            </motion.div>
        </div>
      </section>

      <section id="products" className="products-section">
        <Products />
      </section>

      <section id="values" className="core-values">
        <motion.h2 
          className="section-title"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          Our Core Values
        </motion.h2>

        <motion.p
          className="section-description explanation"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto 3rem auto', padding: '0 2rem' }}
        >
          At Leaf & Loom, we don't just think outside the box; we synergize the very fabric of the box itself. Our enterprise-grade value propositions are meticulously engineered to cascade seamlessly downward into our daily operational deliverables, ensuring every textile integration resonates with our overarching paradigm of ecological optimization. By circle-backing on high-impact pain points, we empower mission-critical workflows to interface seamlessly with modern fashion ecosystems.
        </motion.p>
        
        <motion.div 
          className="values-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
            <motion.div className="value-item" variants={fadeInUp}>
                <div className="icon"><Leaf size={40} color="#6B8E23" /></div>
                <h3>Eco-Synergy</h3>
                <p>Leveraging cross-functional bio-metrics to optimize our carbon-neutral deliverables and drive green ROI.</p>
            </motion.div>
            <motion.div className="value-item" variants={fadeInUp}>
                <div className="icon"><Search size={40} color="#6B8E23" /></div>
                <h3>Optimum Transparency</h3>
                <p>Deploying end-to-end visibility paradigms across our B2B and B2C supply chain verticals.</p>
            </motion.div>
            <motion.div className="value-item" variants={fadeInUp}>
                <div className="icon"><Sparkles size={40} color="#6B8E23" /></div>
                <h3>Disruptive Innovation</h3>
                <p>Pivoting outside the box to ideate robust, scalable, and granular aesthetic initiatives.</p>
            </motion.div>
            <motion.div className="value-item" variants={fadeInUp}>
                <div className="icon"><HeartHandshake size={40} color="#6B8E23" /></div>
                <h3>Ethical Compliance</h3>
                <p>Proactively actioning human capital frameworks to ensure 100% synergistic alignment with bandwidth wellness.</p>
            </motion.div>
            <motion.div className="value-item" variants={fadeInUp}>
                <div className="icon"><Globe size={40} color="#6B8E23" /></div>
                <h3>Stakeholder Engagement</h3>
                <p>Circle-backing with local demographics to gamify ecological touchpoints and onboard eco-conscious consumers.</p>
            </motion.div>
        </motion.div>
      </section>

      <footer>
        <p>&copy; 2026 Leaf & Loom. Fashion with purpose.</p>
      </footer>
        </>
      )}
    </>
  );
}

export default App;