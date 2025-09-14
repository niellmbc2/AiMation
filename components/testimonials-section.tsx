"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Operations Manager",
    company: "TechStart Solutions",
    image: "/professional-woman-smiling.png",
    content:
      "AiMation transformed our entire workflow in just two weeks. We went from spending 20 hours a week on manual data entry to having everything automated. The ROI was immediate and substantial.",
    rating: 5,
    results: "Saved 20 hours/week",
  },
  {
    name: "Michael Chen",
    role: "CEO",
    company: "GrowthCorp",
    image: "/professional-man-suit.png",
    content:
      "The team at AiMation didn't just implement tools – they redesigned our entire business process. Our customer response time improved by 80%, and our team can now focus on strategic work instead of repetitive tasks.",
    rating: 5,
    results: "80% faster response time",
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director",
    company: "Creative Agency Plus",
    image: "/professional-woman-glasses.png",
    content:
      "I was skeptical about no-code solutions, but AiMation proved me wrong. The automation they built for our lead nurturing process increased our conversion rate by 150% while reducing our workload significantly.",
    rating: 5,
    results: "150% conversion increase",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full glass border border-accent/20 text-sm font-medium text-accent mb-4">
            <Star className="w-4 h-4 mr-2" />
            Client Success Stories
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6">
            <span className="text-foreground">What Our</span> <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Don't just take our word for it. Here's how we've helped businesses like yours achieve remarkable results.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <Card className="glass border-0 p-8 md:p-12">
            <CardContent className="p-0">
              <div className="flex items-center justify-center mb-6">
                <Quote className="w-12 h-12 text-primary/30" />
              </div>

              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-6">
                  "{testimonials[currentIndex].content}"
                </blockquote>
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-6">
                  {testimonials[currentIndex].results}
                </div>
              </div>

              <div className="flex items-center justify-center space-x-4">
                <img
                  src={testimonials[currentIndex].image || "/placeholder.svg"}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="text-left">
                  <div className="font-semibold text-foreground">{testimonials[currentIndex].name}</div>
                  <div className="text-sm text-muted-foreground">{testimonials[currentIndex].role}</div>
                  <div className="text-sm text-primary font-medium">{testimonials[currentIndex].company}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <Button variant="outline" size="icon" onClick={prevTestimonial} className="glass bg-transparent">
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? "bg-primary" : "bg-muted"
                  }`}
                />
              ))}
            </div>

            <Button variant="outline" size="icon" onClick={nextTestimonial} className="glass bg-transparent">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
