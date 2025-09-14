"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, HelpCircle } from "lucide-react"

const faqs = [
  {
    question: "How quickly can you implement automation for my business?",
    answer:
      "Most of our automation solutions can be implemented within 1-2 weeks, depending on complexity. Simple workflows like email automation or data syncing can often be set up within 2-3 days. We provide a detailed timeline during our initial consultation based on your specific requirements.",
  },
  {
    question: "Do I need technical knowledge to use the automated systems?",
    answer:
      "Not at all! Our no-code approach means you can manage and modify your automations through intuitive visual interfaces. We provide comprehensive training to your team and create documentation so you can confidently operate and maintain your automated workflows without any coding knowledge.",
  },
  {
    question: "What if my current tools aren't supported?",
    answer:
      "We work with 500+ popular business tools and platforms. If your specific tool isn't directly supported, we can create custom integrations using APIs, webhooks, or other connection methods. Our team will assess your current tech stack during the consultation and provide solutions for seamless integration.",
  },
  {
    question: "How much does automation typically cost?",
    answer:
      "Our pricing varies based on the complexity and scope of your automation needs. Simple workflows start from $500, while comprehensive business automation packages range from $2,000-$10,000. Most clients see ROI within the first month through time savings and increased efficiency. We offer free consultations to provide accurate pricing.",
  },
  {
    question: "What kind of support do you provide after implementation?",
    answer:
      "We provide 30 days of free support after implementation, followed by optional monthly support packages. This includes troubleshooting, minor modifications, training sessions, and system monitoring. We also offer 24/7 emergency support for critical business processes and can provide ongoing optimization recommendations.",
  },
  {
    question: "Can you help with data migration and security?",
    answer:
      "We handle secure data migration as part of our implementation process. All our solutions comply with industry standards like SOC 2, GDPR, and HIPAA where applicable. We implement encryption, access controls, and audit trails to ensure your data remains secure throughout the automation process.",
  },
  {
    question: "What happens if I want to modify or expand my automation later?",
    answer:
      "Our solutions are designed to be scalable and flexible. You can easily modify workflows through the visual interfaces we set up, or contact us for more complex changes. We also offer ongoing optimization services to help you expand your automation as your business grows and evolves.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full glass border border-primary/20 text-sm font-medium text-primary mb-4">
            <HelpCircle className="w-4 h-4 mr-2" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6">
            <span className="text-foreground">Got</span> <span className="text-primary">Questions?</span>
            <br />
            <span className="text-foreground">We Have</span>{" "}
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Answers</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Everything you need to know about our automation services and how we can help transform your business.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="neomorphic border-0 overflow-hidden">
              <CardContent className="p-0">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-secondary/20 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-foreground pr-4">{faq.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-200 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-6">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <a
            href="#contact"
            className="text-primary hover:text-accent transition-colors font-semibold underline underline-offset-4"
          >
            Get in touch with our team
          </a>
        </div>
      </div>
    </section>
  )
}
