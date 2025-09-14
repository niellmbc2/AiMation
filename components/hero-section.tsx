"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Bot, Workflow } from "lucide-react"
import { ScrollAnimation } from "./scroll-animations"
import { InteractiveCounter } from "./interactive-counter"

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Particle system for animated background
    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      opacity: number
      color: string
    }> = []

    // Create particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        color: Math.random() > 0.5 ? "#15803d" : "#84cc16",
      })
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)

      // Update and draw particles
      particles.forEach((particle, index) => {
        particle.x += particle.vx
        particle.y += particle.vy

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.offsetWidth
        if (particle.x > canvas.offsetWidth) particle.x = 0
        if (particle.y < 0) particle.y = canvas.offsetHeight
        if (particle.y > canvas.offsetHeight) particle.y = 0

        // Draw particle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.globalAlpha = particle.opacity
        ctx.fill()

        // Draw connections
        particles.forEach((otherParticle, otherIndex) => {
          if (index !== otherIndex) {
            const dx = particle.x - otherParticle.x
            const dy = particle.y - otherParticle.y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance < 100) {
              ctx.beginPath()
              ctx.moveTo(particle.x, particle.y)
              ctx.lineTo(otherParticle.x, otherParticle.y)
              ctx.strokeStyle = particle.color
              ctx.globalAlpha = ((100 - distance) / 100) * 0.2
              ctx.lineWidth = 1
              ctx.stroke()
            }
          }
        })
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-secondary/20 to-accent/10">
      {/* Animated background canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-30"
        style={{ width: "100%", height: "100%" }}
      />

      {/* Floating elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="neomorphic rounded-full p-4">
          <Bot className="w-8 h-8 text-primary" />
        </div>
      </div>
      <div className="absolute top-32 right-16 animate-float" style={{ animationDelay: "2s" }}>
        <div className="neomorphic rounded-full p-4">
          <Workflow className="w-8 h-8 text-accent" />
        </div>
      </div>
      <div className="absolute bottom-32 left-20 animate-float" style={{ animationDelay: "4s" }}>
        <div className="neomorphic rounded-full p-4">
          <Zap className="w-8 h-8 text-primary" />
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Badge */}
          <ScrollAnimation animation="fadeInUp">
            <div className="inline-flex items-center px-4 py-2 rounded-full glass border border-primary/20 text-sm font-medium text-primary">
              <Zap className="w-4 h-4 mr-2" />
              AI-Powered Business Automation
            </div>
          </ScrollAnimation>

          {/* Main headline */}
          <ScrollAnimation animation="fadeInUp" delay={200}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance">
              <span className="text-foreground">Automate Your</span>
              <br />
              <span className="text-primary">Business Workflows</span>
              <br />
              <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent animate-gradient">
                with AI & No-Code
              </span>
            </h1>
          </ScrollAnimation>

          {/* Subheadline */}
          <ScrollAnimation animation="fadeInUp" delay={400}>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Empower your small or medium business to scale faster with intelligent automation using Monday.com,
              Make.com, Zapier, Notion, GoHighLevel, ChatGPT, and GeminiAI.
            </p>
          </ScrollAnimation>

          {/* Stats */}
          <ScrollAnimation animation="fadeInUp" delay={600}>
            <div className="flex flex-wrap justify-center gap-8 py-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">
                  <InteractiveCounter end={500} suffix="+" />
                </div>
                <div className="text-sm text-muted-foreground">Workflows Automated</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent">
                  <InteractiveCounter end={95} suffix="%" />
                </div>
                <div className="text-sm text-muted-foreground">Time Saved</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">
                  <InteractiveCounter end={200} suffix="+" />
                </div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
            </div>
          </ScrollAnimation>

          {/* CTA buttons */}
          <ScrollAnimation animation="fadeInUp" delay={800}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="text-lg px-8 py-4 animate-pulse-glow group">
                Start Automating Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 glass bg-transparent">
                Watch Demo
              </Button>
            </div>
          </ScrollAnimation>

          {/* Tool logos */}
          <ScrollAnimation animation="fadeInUp" delay={1000}>
            <div className="pt-16">
              <p className="text-sm text-muted-foreground mb-8">Trusted integrations with</p>
              <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
                <div className="text-lg font-semibold hover:opacity-100 transition-opacity cursor-pointer">
                  Monday.com
                </div>
                <div className="text-lg font-semibold hover:opacity-100 transition-opacity cursor-pointer">
                  Make.com
                </div>
                <div className="text-lg font-semibold hover:opacity-100 transition-opacity cursor-pointer">Zapier</div>
                <div className="text-lg font-semibold hover:opacity-100 transition-opacity cursor-pointer">Notion</div>
                <div className="text-lg font-semibold hover:opacity-100 transition-opacity cursor-pointer">
                  GoHighLevel
                </div>
                <div className="text-lg font-semibold hover:opacity-100 transition-opacity cursor-pointer">ChatGPT</div>
                <div className="text-lg font-semibold hover:opacity-100 transition-opacity cursor-pointer">
                  GeminiAI
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent pointer-events-none" />
    </section>
  )
}
