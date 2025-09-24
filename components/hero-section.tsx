"use client"

import { useState, useEffect } from "react"
import { Heart, Phone, MessageCircle, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-gradient-soft overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-pulse-gentle"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-pulse-gentle"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-accent/10 rounded-full blur-lg animate-pulse-gentle"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Main heading */}
          <div className="mb-8">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-balance mb-6">
              <span className="text-secondary">Você</span> <span className="text-primary">não está</span>{" "}
              <span className="text-secondary">sozinho</span>
            </h1>
            <div className="flex items-center justify-center mb-6">
              <Heart className="w-8 h-8 text-primary fill-current mr-3" />
              <span className="text-2xl sm:text-3xl font-semibold text-primary">Setembro Amarelo</span>
            </div>
          </div>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 text-pretty leading-relaxed">
            Uma campanha de conscientização sobre a prevenção do suicídio e valorização da vida. Juntos, podemos fazer a
            diferença e oferecer apoio a quem precisa.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-4 text-lg font-semibold rounded-full hover-lift"
              asChild
            >
              <a href="tel:188" className="flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                CVV 188 - Ligue Agora
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg font-semibold rounded-full hover-lift bg-transparent"
              asChild
            >
              <a href="#apoio" className="flex items-center">
                <MessageCircle className="w-5 h-5 mr-2" />
                Buscar Ajuda
              </a>
            </Button>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 hover-lift">
              <div className="text-3xl font-bold text-primary mb-2">24h</div>
              <div className="text-muted-foreground">Atendimento CVV</div>
            </div>
            <div className="text-center p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 hover-lift">
              <div className="text-3xl font-bold text-primary mb-2">188</div>
              <div className="text-muted-foreground">Número gratuito</div>
            </div>
            <div className="text-center p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 hover-lift">
              <div className="text-3xl font-bold text-primary mb-2">
                <Users className="w-8 h-8 mx-auto mb-1" />
              </div>
              <div className="text-muted-foreground">Voluntários treinados</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
