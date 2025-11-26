import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About: React.FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  }

  const stats = [
    { number: "500+", label: "Happy Customers" },
    { number: "1000+", label: "Handcrafted Items" },
    { number: "50+", label: "Unique Patterns" },
    { number: "5+", label: "Years of Experience" }
  ]

  const features = [
    {
      icon: "🧶",
      title: "Premium Yarns",
      description: "We use only the finest, softest yarns that feel amazing against your skin."
    },
    {
      icon: "✨",
      title: "Handcrafted",
      description: "Every piece is lovingly made by hand with attention to detail and quality."
    },
    {
      icon: "🎨",
      title: "Custom Designs",
      description: "Create your perfect piece with our custom design and color options."
    },
    {
      icon: "💝",
      title: "Made with Love",
      description: "Each creation is infused with care, passion, and a personal touch."
    }
  ]

  return (
    <section id="about" ref={ref} className="section-padding bg-white">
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
            Our <span className="text-gradient">Story</span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Knitich was born from a passion for creating beautiful, functional pieces that bring joy and comfort to everyday life. 
            What started as a hobby has grown into a beloved brand that celebrates the art of crochet.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="card p-6 text-center group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-knitich-dark mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-gradient-to-r from-knitich-primary/10 to-knitich-secondary/10 rounded-2xl p-8 md:p-12 mb-16"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-3xl font-display font-bold text-center text-knitich-dark mb-12"
          >
            Our <span className="text-gradient">Achievements</span>
          </motion.h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center"
              >
                <motion.div 
                  className="text-4xl md:text-5xl font-bold text-knitich-accent mb-2"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ delay: index * 0.1 + 0.5, type: "spring", stiffness: 200 }}
                >
                  {stat.number}
                </motion.div>
                <p className="text-lg text-knitich-dark font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Story Section */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={itemVariants}>
            <h3 className="text-3xl font-display font-bold text-knitich-dark mb-6">
              From <span className="text-gradient">Hobby</span> to <span className="text-gradient">Passion</span>
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              What began as a simple hobby in a cozy corner of our home has blossomed into something truly special. 
              Every stitch tells a story, every pattern holds a memory, and every creation carries a piece of our heart.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We believe that handmade items have a soul that mass-produced goods simply can't replicate. 
              That's why we pour our love, creativity, and attention to detail into every piece we create.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary"
            >
              Read Our Full Story
            </motion.button>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="relative"
          >
            <div className="relative z-10">
              <div className="w-full h-96 bg-gradient-to-br from-knitich-primary/30 to-knitich-secondary/30 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4 animate-knit">🧶</div>
                  <p className="text-knitich-dark font-medium">Our Crafting Journey</p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-knitich-accent/20 rounded-full blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-knitich-tertiary/20 rounded-full blur-xl" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About


