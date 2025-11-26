import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Gallery: React.FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const galleryImages = [
    {
      id: 1,
      src: "🧶",
      title: "Cozy Winter Collection",
      category: "Home Decor",
      description: "Warm blankets and throws for the cold season"
    },
    {
      id: 2,
      src: "🧣",
      title: "Elegant Scarves",
      category: "Fashion",
      description: "Stylish accessories for every outfit"
    },
    {
      id: 3,
      src: "🪴",
      title: "Plant Hangers",
      category: "Home Decor",
      description: "Beautiful macramé for your indoor garden"
    },
    {
      id: 4,
      src: "👶",
      title: "Baby Collection",
      category: "Children",
      description: "Adorable items for little ones"
    },
    {
      id: 5,
      src: "🛍️",
      title: "Market Bags",
      category: "Accessories",
      description: "Eco-friendly shopping companions"
    },
    {
      id: 6,
      src: "🐱",
      title: "Amigurumi Toys",
      category: "Toys",
      description: "Cute crochet animals and characters"
    },
    {
      id: 7,
      src: "🧥",
      title: "Winter Wear",
      category: "Fashion",
      description: "Cozy sweaters and cardigans"
    },
    {
      id: 8,
      src: "🏠",
      title: "Home Accents",
      category: "Home Decor",
      description: "Beautiful touches for your space"
    }
  ]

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

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    },
    hover: { 
      scale: 1.05,
      transition: { duration: 0.3 }
    }
  }

  const lightboxVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.3, ease: "easeOut" }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      transition: { duration: 0.2 }
    }
  }

  return (
    <section id="gallery" ref={ref} className="section-padding bg-white">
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
            Our <span className="text-gradient">Gallery</span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Take a peek at our latest creations and get inspired by the beauty of handcrafted crochet. 
            Each piece tells a unique story of creativity and craftsmanship.
          </motion.p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              variants={imageVariants}
              whileHover="hover"
              className="group cursor-pointer"
              onClick={() => setSelectedImage(index)}
            >
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-knitich-primary/20 to-knitich-secondary/20 aspect-square">
                <div className="w-full h-full flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500">
                  {image.src}
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-white font-semibold text-lg mb-1">
                    {image.title}
                  </h3>
                  <p className="text-white/80 text-sm mb-2">
                    {image.category}
                  </p>
                  <p className="text-white/70 text-xs">
                    {image.description}
                  </p>
                </div>

                {/* Click indicator */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-sm">👁️</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                variants={lightboxVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center z-10 hover:bg-white/30 transition-colors"
                >
                  <span className="text-white text-xl">×</span>
                </button>

                {/* Navigation buttons */}
                <button
                  onClick={() => setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center z-10 hover:bg-white/30 transition-colors"
                >
                  <span className="text-white text-xl">‹</span>
                </button>

                <button
                  onClick={() => setSelectedImage((selectedImage + 1) % galleryImages.length)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center z-10 hover:bg-white/30 transition-colors"
                >
                  <span className="text-white text-xl">›</span>
                </button>

                {/* Image content */}
                <div className="bg-gradient-to-br from-knitich-primary/20 to-knitich-secondary/20 p-12 text-center">
                  <div className="text-9xl mb-6">
                    {galleryImages[selectedImage].src}
                  </div>
                  
                  <h3 className="text-3xl font-display font-bold text-knitich-dark mb-4">
                    {galleryImages[selectedImage].title}
                  </h3>
                  
                  <p className="text-lg text-knitich-secondary font-medium mb-3">
                    {galleryImages[selectedImage].category}
                  </p>
                  
                  <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                    {galleryImages[selectedImage].description}
                  </p>
                </div>

                {/* Image counter */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="text-white text-sm">
                    {selectedImage + 1} of {galleryImages.length}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Section */}
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-knitich-primary/10 to-knitich-secondary/10 rounded-2xl p-8 md:p-12"
          >
            <h3 className="text-3xl font-display font-bold text-knitich-dark mb-4">
              Inspired by What You See?
            </h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Let us create something special just for you. Our custom orders bring your vision to life with the same care and quality.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Start Custom Order
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Gallery


