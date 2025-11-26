import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const FloatingYarn: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const yarns = containerRef.current.querySelectorAll('.floating-yarn')
    
    // Create floating animation for each yarn
    yarns.forEach((yarn, index) => {
      const delay = index * 0.5
      const duration = 3 + Math.random() * 2
      const yDistance = 20 + Math.random() * 30
      const xDistance = 10 + Math.random() * 20
      
      gsap.set(yarn, { 
        x: (Math.random() - 0.5) * 100,
        y: (Math.random() - 0.5) * 100,
        rotation: Math.random() * 360
      })

      gsap.to(yarn, {
        y: `+=${yDistance}`,
        x: `+=${xDistance}`,
        rotation: `+=${180 + Math.random() * 180}`,
        duration: duration,
        delay: delay,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      })
    })

    // Cleanup
    return () => {
      yarns.forEach(yarn => {
        gsap.killTweensOf(yarn)
      })
    }
  }, [])

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Floating yarn elements */}
      <div className="floating-yarn absolute top-20 left-10 w-4 h-4 bg-knitich-primary/30 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-32 right-16 w-3 h-3 bg-knitich-secondary/40 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-48 left-20 w-5 h-5 bg-knitich-accent/25 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-64 right-24 w-2 h-2 bg-knitich-tertiary/35 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-80 left-32 w-4 h-4 bg-knitich-primary/20 rounded-full blur-sm" />
      
      <div className="floating-yarn absolute top-96 right-8 w-3 h-3 bg-knitich-secondary/30 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[28rem] left-16 w-5 h-5 bg-knitich-accent/20 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[32rem] right-32 w-2 h-2 bg-knitich-tertiary/25 rounded-full blur-sm" />
      
      <div className="floating-yarn absolute top-[40rem] left-8 w-4 h-4 bg-knitich-primary/35 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[44rem] right-20 w-3 h-3 bg-knitich-secondary/20 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[48rem] left-28 w-5 h-5 bg-knitich-accent/30 rounded-full blur-sm" />
      
      <div className="floating-yarn absolute top-[56rem] right-12 w-2 h-2 bg-knitich-tertiary/40 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[60rem] left-24 w-4 h-4 bg-knitich-primary/25 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[64rem] right-28 w-3 h-3 bg-knitich-secondary/35 rounded-full blur-sm" />
      
      <div className="floating-yarn absolute top-[72rem] left-12 w-5 h-5 bg-knitich-accent/20 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[76rem] right-16 w-2 h-2 bg-knitich-tertiary/30 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[80rem] left-36 w-4 h-4 bg-knitich-primary/40 rounded-full blur-sm" />
      
      <div className="floating-yarn absolute top-[88rem] right-24 w-3 h-3 bg-knitich-secondary/25 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[92rem] left-20 w-5 h-5 bg-knitich-accent/35 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[96rem] right-36 w-2 h-2 bg-knitich-tertiary/20 rounded-full blur-sm" />
      
      <div className="floating-yarn absolute top-[104rem] left-16 w-4 h-4 bg-knitich-primary/30 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[108rem] right-20 w-3 h-3 bg-knitich-secondary/40 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[112rem] left-32 w-5 h-5 bg-knitich-accent/25 rounded-full blur-sm" />
      
      <div className="floating-yarn absolute top-[120rem] right-8 w-2 h-2 bg-knitich-tertiary/35 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[124rem] left-24 w-4 h-4 bg-knitich-primary/20 rounded-full blur-sm" />
      <div className="floating-yarn absolute top-[128rem] right-32 w-3 h-3 bg-knitich-secondary/30 rounded-full blur-sm" />
    </div>
  )
}

export default FloatingYarn


