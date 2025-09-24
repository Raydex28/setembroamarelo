"use client"

import { useEffect, useState } from "react"
import { Quote, Heart, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [currentQuote, setCurrentQuote] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("depoimentos")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  // Auto-rotate quotes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % motivationalQuotes.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const testimonials = [
    {
      name: "Ana M.",
      age: "28 anos",
      text: "Buscar ajuda foi a melhor decisão que tomei. O CVV me ouviu sem julgamentos e me ajudou a encontrar forças para continuar. Hoje posso dizer que a vida vale a pena.",
      role: "Estudante universitária",
    },
    {
      name: "Carlos R.",
      age: "35 anos",
      text: "Depois de perder meu emprego, entrei em depressão profunda. Conversar com um psicólogo e ter o apoio da família me mostrou que existem saídas. Hoje tenho um novo trabalho e uma nova perspectiva.",
      role: "Engenheiro",
    },
    {
      name: "Maria S.",
      age: "42 anos",
      text: "Como mãe, pensei que não tinha mais forças. Mas descobri que pedir ajuda não é fraqueza, é coragem. Meus filhos me deram motivos para lutar, e hoje somos uma família mais unida.",
      role: "Mãe e professora",
    },
    {
      name: "João P.",
      age: "19 anos",
      text: "Na adolescência, me sentia completamente perdido. Conversar com outros jovens que passaram por situações similares me mostrou que não estava sozinho. Hoje ajudo outros jovens também.",
      role: "Estudante e voluntário",
    },
  ]

  const motivationalQuotes = [
    {
      text: "Você é mais forte do que imagina e mais amado do que pensa.",
      author: "Setembro Amarelo",
    },
    {
      text: "Cada novo dia é uma oportunidade de recomeçar e encontrar motivos para sorrir.",
      author: "Setembro Amarelo",
    },
    {
      text: "Sua vida tem valor inestimável. Você faz diferença no mundo.",
      author: "Setembro Amarelo",
    },
    {
      text: "Pedir ajuda é um ato de coragem, não de fraqueza.",
      author: "Setembro Amarelo",
    },
    {
      text: "Mesmo nos momentos mais difíceis, existe esperança. Você não está sozinho.",
      author: "Setembro Amarelo",
    },
    {
      text: "Sua história ainda está sendo escrita. Os melhores capítulos podem estar por vir.",
      author: "Setembro Amarelo",
    },
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="depoimentos" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6 text-balance">
              Histórias de <span className="text-primary">Esperança</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Conheça histórias reais de pessoas que encontraram forças para superar momentos difíceis. Suas
              experiências mostram que sempre há esperança e que buscar ajuda faz a diferença.
            </p>
          </div>

          {/* Motivational quotes carousel */}
          <div className="mb-16">
            <div className="bg-gradient-warm rounded-3xl p-8 text-center max-w-4xl mx-auto hover-lift">
              <Quote className="w-12 h-12 text-secondary mx-auto mb-6" />
              <div className="min-h-[120px] flex items-center justify-center">
                <blockquote className="text-xl sm:text-2xl font-medium text-secondary text-balance leading-relaxed">
                  "{motivationalQuotes[currentQuote].text}"
                </blockquote>
              </div>
              <cite className="text-secondary/70 font-medium">— {motivationalQuotes[currentQuote].author}</cite>
              <div className="flex justify-center mt-6 space-x-2">
                {motivationalQuotes.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuote(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentQuote ? "bg-secondary" : "bg-secondary/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-secondary text-center mb-8">Depoimentos de Superação</h3>

            <div className="relative max-w-4xl mx-auto">
              <Card className="bg-card border border-border hover-lift">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                        <Heart className="w-8 h-8 text-primary fill-current" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <blockquote className="text-lg text-muted-foreground leading-relaxed mb-4">
                        "{testimonials[currentTestimonial].text}"
                      </blockquote>
                      <div className="flex items-center justify-between">
                        <div>
                          <cite className="font-semibold text-secondary not-italic">
                            {testimonials[currentTestimonial].name}
                          </cite>
                          <div className="text-sm text-muted-foreground">
                            {testimonials[currentTestimonial].age} • {testimonials[currentTestimonial].role}
                          </div>
                        </div>
                        <div className="flex space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-primary fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Navigation buttons */}
              <div className="flex justify-center mt-6 space-x-4">
                <Button variant="outline" size="sm" onClick={prevTestimonial} className="rounded-full bg-transparent">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <div className="flex items-center space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentTestimonial ? "bg-primary" : "bg-muted-foreground/30"
                      }`}
                    />
                  ))}
                </div>
                <Button variant="outline" size="sm" onClick={nextTestimonial} className="rounded-full bg-transparent">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Additional motivational messages */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-primary/5 border-primary/20 hover-lift">
              <CardContent className="p-6 text-center">
                <Heart className="w-8 h-8 text-primary fill-current mx-auto mb-4" />
                <h4 className="font-semibold text-secondary mb-2">Você é importante</h4>
                <p className="text-sm text-muted-foreground">
                  Sua presença faz diferença na vida de muitas pessoas, mesmo que você não perceba.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20 hover-lift">
              <CardContent className="p-6 text-center">
                <Quote className="w-8 h-8 text-primary mx-auto mb-4" />
                <h4 className="font-semibold text-secondary mb-2">Falar ajuda</h4>
                <p className="text-sm text-muted-foreground">
                  Compartilhar seus sentimentos com alguém de confiança pode aliviar o peso que você carrega.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20 hover-lift md:col-span-2 lg:col-span-1">
              <CardContent className="p-6 text-center">
                <Star className="w-8 h-8 text-primary fill-current mx-auto mb-4" />
                <h4 className="font-semibold text-secondary mb-2">Há esperança</h4>
                <p className="text-sm text-muted-foreground">
                  Mesmo nos momentos mais escuros, sempre existe uma luz no fim do túnel.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
