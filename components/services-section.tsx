"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Workflow, Bot, Users, BookOpen, Puzzle, Target, ArrowRight, Zap } from "lucide-react"
import { ScrollAnimation } from "./scroll-animations"

const services = [
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Streamline repetitive tasks and connect your favorite tools seamlessly.",
    tools: ["Monday.com", "Make.com", "Zapier"],
    benefits: ["Save 10+ hours per week", "Reduce human errors", "Increase productivity by 300%"],
  },
  {
    icon: Bot,
    title: "AI-Powered Productivity",
    description: "Leverage AI to enhance decision-making and automate complex processes.",
    tools: ["ChatGPT", "GeminiAI", "Custom AI Models"],
    benefits: ["Smart content generation", "Automated data analysis", "Intelligent task routing"],
  },
  {
    icon: Users,
    title: "CRM & Client Management",
    description: "Automate your sales pipeline and nurture customer relationships effortlessly.",
    tools: ["GoHighLevel", "HubSpot", "Salesforce"],
    benefits: ["Automated follow-ups", "Lead scoring", "Pipeline optimization"],
  },
  {
    icon: BookOpen,
    title: "Knowledge & Collaboration",
    description: "Centralize information and enhance team collaboration with smart systems.",
    tools: ["Notion", "Airtable", "Google Workspace"],
    benefits: ["Centralized knowledge base", "Real-time collaboration", "Automated documentation"],
  },
  {
    icon: Puzzle,
    title: "Custom Integrations",
    description: "Connect any tools in your tech stack with custom-built integrations.",
    tools: ["APIs", "Webhooks", "Custom Scripts"],
    benefits: ["Seamless data flow", "Unified workflows", "Scalable solutions"],
  },
  {
    icon: Target,
    title: "Strategy & Consulting",
    description: "Get expert guidance on automation strategy and implementation roadmaps.",
    tools: ["Process Analysis", "ROI Optimization", "Training"],
    benefits: ["Strategic planning", "Best practices", "Ongoing support"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation animation="fadeInUp">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full glass border border-primary/20 text-sm font-medium text-primary mb-4">
              <Zap className="w-4 h-4 mr-2" />
              Our Services
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6">
              <span className="text-foreground">Comprehensive</span>{" "}
              <span className="text-primary">Automation Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              From simple task automation to complex AI-powered workflows, we help businesses of all sizes achieve
              operational excellence.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ScrollAnimation key={service.title} animation="fadeInUp" delay={index * 100}>
              <Card className="neomorphic border-0 hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 h-full">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors group-hover:scale-110 duration-300">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-sm text-primary mb-2">Tools & Platforms</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full hover:bg-accent/20 transition-colors"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-primary mb-2">Key Benefits</h4>
                    <ul className="space-y-1">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="text-sm text-muted-foreground flex items-center">
                          <ArrowRight className="w-3 h-3 text-accent mr-2 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full group hover:bg-primary hover:text-primary-foreground transition-all duration-300 bg-transparent"
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation animation="fadeInUp" delay={600}>
          <div className="text-center mt-16">
            <Button size="lg" className="animate-pulse-glow">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
