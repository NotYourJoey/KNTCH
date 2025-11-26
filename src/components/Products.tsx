import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Products: React.FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Products', icon: '🌟' },
    { id: 'home', name: 'Home Decor', icon: '🏠' },
    { id: 'clothing', name: 'Clothing', icon: '👕' },
    { id: 'accessories', name: 'Accessories', icon: '👜' },
    { id: 'toys', name: 'Toys & Gifts', icon: '🧸' }
  ]

  const products = [
    {
      id: 1,
      name: "Cozy Blanket",
      category: "home",
      price: "$89.99",
      image: "🧶",
      description: "Soft, warm blanket perfect for chilly evenings",
      rating: 4.9,
      reviews: 127,
      featured: true
    },
    {
      id: 2,
      name: "Winter Scarf",
      category: "clothing",
      price: "$34.99",
      image: "🧣",
      description: "Elegant scarf with intricate stitch patterns",
      rating: 4.8,
      reviews: 89,
      featured: false
    },
    {
      id: 3,
      name: "Plant Hanger",
      category: "home",
      price: "$24.99",
      image: "🪴",
      description: "Beautiful macramé plant hanger for your greenery",
      rating: 4.7,
      reviews: 156,
      featured: true
    },
    {
      id: 4,
      name: "Baby Booties",
      category: "clothing",
      price: "$19.99",
      image: "👶",
      description: "Adorable booties for little ones",
      rating: 5.0,
      reviews: 203,
      featured: false
    },
    {
      id: 5,
      name: "Market Bag",
      category: "accessories",
      price: "$29.99",
      image: "🛍️",
      description: "Stylish and sturdy shopping bag",
      rating: 4.6,
      reviews: 78,
      featured: false
    },
    {
      id: 6,
      name: "Amigurumi Cat",
      category: "toys",
      price: "$39.99",
      image: "🐱",
      description: "Cute crochet cat toy for all ages",
      rating: 4.9,
      reviews: 142,
      featured: true
    }
  ]

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    },
    hover: { 
      y: -10, 
      scale: 1.02,
      transition: { duration: 0.3 }
    }
  }

  return (
    <section id="products" ref={ref} className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-display font-bold text-knitich-dark mb-6"
          >
            Our <span className="text-gradient">Collection</span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Discover our handcrafted treasures, each piece made with love and attention to detail. 
            From cozy home decor to stylish accessories, find something special for yourself or your loved ones.
          </motion.p>
        </motion.div>

        {/* Category Filter */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-knitich-primary text-knitich-dark shadow-lg'
                  : 'bg-white text-knitich-dark hover:bg-knitich-primary/20'
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              <span>{category.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                whileHover="hover"
                className="card overflow-hidden group"
              >
                {/* Product Image */}
                <div className="relative h-64 bg-gradient-to-br from-knitich-primary/20 to-knitich-secondary/20 flex items-center justify-center overflow-hidden">
                  <div className="text-8xl group-hover:scale-110 transition-transform duration-500">
                    {product.image}
                  </div>
                  
                  {/* Featured Badge */}
                  {product.featured && (
                    <div className="absolute top-4 right-4 bg-knitich-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </div>
                  )}
                  
                  {/* Quick Actions */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
                    >
                      ❤️
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 bg-knitich-primary rounded-full flex items-center justify-center shadow-lg"
                    >
                      👁️
                    </motion.button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-knitich-secondary font-medium uppercase tracking-wide">
                      {categories.find(c => c.id === product.category)?.name}
                    </span>
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-500">⭐</span>
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm text-gray-500">({product.reviews})</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-knitich-dark mb-2">
                    {product.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-knitich-accent">
                      {product.price}
                    </span>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-primary"
                    >
                      Add to Cart
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Button */}
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary text-lg px-8 py-4"
          >
            View All Products
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Products


