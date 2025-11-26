import React from 'react'
import { motion } from 'framer-motion'
import heroImage from '../assets/hero.jpg'

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image from assets folder */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroImage})`
        }}
      />
      
      {/* Overlay for better text readability - reduced opacity for clearer image */}
      <div className="absolute inset-0 bg-white/45" />
      
      {/* Simple Background Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-knitich-primary to-knitich-secondary z-10" />

      {/* Main Content */}
      <div className="relative z-10 container-custom text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto space-y-8"
        >
          {/* Simple Badge */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center space-x-2 text-knitich-secondary text-sm font-medium bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm">
              <span>✨</span>
              <span>Handcrafted with Love</span>
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-knitich-dark leading-tight"
          >
            Where{' '}
            <span className="text-knitich-primary text-outline">
              Creativity
            </span>
            <br />
            Meets{' '}
            <span className="text-knitich-secondary">Comfort</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-2xl mx-auto font-medium"
          >
            Discover handcrafted crochet creations that bring warmth and beauty to your life. 
            Each piece is made with care using premium materials.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ 
                scale: 1.05, 
                y: -3,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 10 
              }}
              className="bg-knitich-primary text-knitich-dark px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-knitich-primary/20 hover:bg-yellow-400"
            >
              Explore Collection
            </motion.button>
            
            <motion.button
              whileHover={{ 
                scale: 1.05, 
                y: -3,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 10 
              }}
              className="bg-knitich-secondary text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-knitich-secondary/20 hover:bg-blue-600"
            >
              Start Custom Order
            </motion.button>
          </motion.div>

          {/* Simple Trust Indicator */}
          <motion.div 
            variants={itemVariants}
            className="pt-8"
          >
            <div className="flex items-center justify-center space-x-2 text-gray-600 bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-sm">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
              <span className="text-sm font-medium">500+ Happy Customers</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Simple Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-knitich-dark/30 rounded-full flex justify-center bg-white/80 backdrop-blur-sm"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-knitich-dark/60 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
