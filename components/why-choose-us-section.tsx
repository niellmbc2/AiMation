"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, Users, Zap, Shield, TrendingUp } from "lucide-react"

const reasons = [
  {
    icon: Clock,
    title: "Rapid Implementation",
    description:
      "Get your automation up and running in days, not months. Our proven methodologies ensure quick deployment with minimal disruption to your business.",
    badge: "Fast Setup",
    stats: "Average 7-day deployment",
  },
  {
    icon: Users,
    title: "Expert Team",
    description:
      "Work with certified professionals who understand both technology and business processes. Our team has 50+ years of combined experience in automation.",
    badge: "Certified Experts",
    stats: "50+ years experience",
  },
  {
    icon: TrendingUp,
    title: "Proven ROI",
    description:
      "Our clients typically see 300% productivity increase and 70% cost reduction within the first quarter. We focus on measurable business outcomes.",
    badge: "Guaranteed Results",
    stats: "300% productivity boost",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Your data security is our priority. We implement enterprise-grade security measures and comply with industry standards like SOC 2 and GDPR.",
    badge: "Secure & Compliant",
    stats: "SOC 2 certified",
  },
  {
    icon: Zap,
    title: "No-Code Approach",
    description:
      "Empower your team with visual, no-code solutions that anyone can understand and maintain. No technical expertise required for day-to-day operations.",
    badge: "User-Friendly",
    stats: "Zero coding required",
  },
]

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full glass border border-accent/20 text-sm font-medium text-accent mb-4">
            <CheckCircle className="w-4 h-4 mr-2" />
            Why Choose AiMation
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6">
            <span className="text-foreground">The</span> <span className="text-primary">Smart Choice</span>{" "}
            <span className="text-foreground">for</span>
            <br />
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Business Automation
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            We don't just implement tools – we transform how your business operates. Here's what sets us apart from the
            competition.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <Card
              key={reason.title}
              className="neomorphic border-0 p-8 hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1"
            >
              <CardContent className="p-0">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <reason.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-bold text-foreground">{reason.title}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {reason.badge}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{reason.description}</p>
                    <div className="text-sm font-semibold text-accent">{reason.stats}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats section */}
        <div className="glass rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Trusted by Growing Businesses</h3>
            <p className="text-muted-foreground">
              Join hundreds of companies that have transformed their operations with AiMation
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">200+</div>
              <div className="text-sm text-muted-foreground">Businesses Automated</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Workflows Created</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
