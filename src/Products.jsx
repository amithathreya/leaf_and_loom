import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import coconutCupsImg from '../assets/product_images/Coconutcupsandplates.png';
import seedPaperNotebooksImg from '../assets/product_images/Seedpapernotebooks.png';
import bambooCombsImg from '../assets/product_images/Bamboocombs.png';
import bottlesImg from '../assets/product_images/Bottles.png';
import cottonShirtsImg from '../assets/product_images/Cottonshirts.png';
import slippersImg from '../assets/product_images/Slippers.png';

const productsData = [
  {
    id: 1,
    name: "Coconut Cups",
    category: "Sustainable Homeware",
    image: coconutCupsImg,
    description: "Hand-crafted from 100% natural, discarded coconut shells. These cups are polished with organic coconut oil, making them perfect for your morning smoothie bowls or iced coffees.",
    designer: "Elena R. - Artisan Coordinator",
    details: "Each shell is unique in its shape and pattern. Transforming agricultural waste into functional art aligns perfectly with our zero-waste mission."
  },
  {
    id: 2,
    name: "Seed Paper Notebooks",
    category: "Eco Stationery",
    image: seedPaperNotebooksImg,
    description: "A biodegradable notebook made from post-consumer recycled paper embedded with wildflower seeds. Once you fill it up, plant the pages and watch them grow.",
    designer: "Marcus T. - Eco Product Developer",
    details: "We wanted to create a product that gives back to the earth directly. The plantable pages use non-toxic ink, ensuring the soil remains healthy."
  },
  {
    id: 3,
    name: "Bamboo Combs",
    category: "Personal Care",
    image: bambooCombsImg,
    description: "Gentle on your hair and the planet. Crafted from naturally sustainable bamboo, these styling combs are naturally anti-static.",
    designer: "Sarah K. - Lifestyle Accessories",
    details: "Bamboo is one of the fastest-growing resources on earth, requiring no pesticides and little water, making it a perfect eco-friendly material choice."
  },
  {
    id: 4,
    name: "Eco Thermos Bottles",
    category: "Essentials",
    image: bottlesImg,
    description: "Durable, insulated bottles to keep your water cold and your coffee hot. Designed to replace single-use plastics forever.",
    designer: "David M. - Industrial Design",
    details: "Constructed with food-grade materials and built for a lifetime of hydration. Let's make single-use plastic bottles a thing of the past."
  },
  {
    id: 5,
    name: "Organic Cotton Shirts",
    category: "Everyday Wear",
    image: cottonShirtsImg,
    description: "Hand-spun from 100% organic cotton. This shirt breathes easily and softens with every wash, avoiding synthetic micro-plastics.",
    designer: "Elena R. - Lead Textile Artist",
    details: "Dyed using natural plant extracts to preserve the ecosystem, ensuring your foundational wardrobe choices stay radically pure."
  },
  {
    id: 6,
    name: "Sustainable Slippers",
    category: "Footwear",
    image: slippersImg,
    description: "Incredibly comfortable, naturally antimicrobial slippers built from woven plant fibers and recycled natural rubber soles.",
    designer: "Li W. - Footwear Specialist",
    details: "Designed for longevity, relying on sturdy organic plant fibers that breathe naturally without leaning on synthetics."
  }
];

export default function Products() {
  const [selectedId, setSelectedId] = useState(null);

  const selectedProduct = productsData.find(p => p.id === selectedId);

  return (
    <div className="products-container">
      <div className="products-header">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Handcrafted by Experts
        </motion.h2>
        <motion.p 
          className="products-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Every garment tells a story of ethical craftsmanship, sustainable materials, and the masterful hands that shaped it.
        </motion.p>
      </div>

      <div className="products-grid">
        {productsData.map((product) => (
          <motion.div 
            key={product.id}
            layoutId={`product-card-${product.id}`}
            className="product-card"
            onClick={() => setSelectedId(product.id)}
            whileHover={{ y: -10 }}
          >
            <motion.div className="product-image-container" layoutId={`product-image-container-${product.id}`}>
              <motion.img 
                src={product.image} 
                alt={product.name} 
                className="product-image"
                layoutId={`product-image-${product.id}`}
              />
            </motion.div>
            <motion.div className="product-info" layoutId={`product-info-${product.id}`}>
              <motion.span className="product-category" layoutId={`product-category-${product.id}`}>{product.category}</motion.span>
              <motion.h3 layoutId={`product-name-${product.id}`}>{product.name}</motion.h3>
              <motion.div className="explore-btn" layoutId={`product-btn-${product.id}`}>
                View Details <ArrowRight size={16} />
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && selectedProduct && (
          <>
            <motion.div 
              className="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
            />
            <div className="modal-wrapper">
              <motion.div 
                className="product-modal"
                layoutId={`product-card-${selectedProduct.id}`}
              >
                <button className="close-modal" onClick={() => setSelectedId(null)}>
                  <X />
                </button>

                <motion.div className="modal-image-col" layoutId={`product-image-container-${selectedProduct.id}`}>
                  <motion.img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    layoutId={`product-image-${selectedProduct.id}`}
                  />
                </motion.div>

                <motion.div className="modal-content-col" layoutId={`product-info-${selectedProduct.id}`}>
                  <motion.span className="product-category" layoutId={`product-category-${selectedProduct.id}`}>
                    {selectedProduct.category}
                  </motion.span>
                  <motion.h2 layoutId={`product-name-${selectedProduct.id}`}>
                    {selectedProduct.name}
                  </motion.h2>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="modal-details"
                  >
                    <p className="product-description">{selectedProduct.description}</p>
                    
                    <div className="designer-quote">
                      <strong>Designed by {selectedProduct.designer}</strong>
                      <p>"{selectedProduct.details}"</p>
                    </div>

                    <button className="add-to-cart-btn btn">
                      Purchase Responsibly
                    </button>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}