"use client"

import { useEffect, useState } from "react"
import { Calendar, Heart, Users, Target } from "lucide-react"

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("sobre")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6 text-balance">
              Sobre o <span className="text-primary">Setembro Amarelo</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Uma campanha mundial de conscientização sobre a prevenção do suicídio, promovendo a valorização da vida e
              o cuidado com a saúde mental.
            </p>
          </div>

          {/* Main content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-secondary mb-2">Origem da Campanha</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Iniciada em 2015 no Brasil, a campanha acontece durante todo o mês de setembro, com o objetivo de
                    alertar a população sobre a realidade do suicídio e suas formas de prevenção.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-secondary mb-2">Valorização da Vida</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    A campanha promove a conscientização sobre a importância de valorizar a vida, oferecendo apoio
                    emocional e informações sobre onde buscar ajuda profissional.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-secondary mb-2">Rede de Apoio</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Construir uma rede de apoio sólida é fundamental. Familiares, amigos e profissionais podem fazer a
                    diferença na vida de quem está passando por momentos difíceis.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-warm p-8 rounded-3xl shadow-lg hover-lift">
                <div className="text-center">
                  <Target className="w-16 h-16 text-secondary mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-secondary mb-4">Nossa Missão</h3>
                  <p className="text-secondary/80 leading-relaxed mb-6">
                    Promover a conscientização sobre a prevenção do suicídio, quebrar tabus e estigmas, e mostrar que
                    buscar ajuda é um ato de coragem.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-background/20 rounded-xl p-4">
                      <div className="text-2xl font-bold text-secondary">90%</div>
                      <div className="text-sm text-secondary/70">Casos preveníveis</div>
                    </div>
                    <div className="bg-background/20 rounded-xl p-4">
                      <div className="text-2xl font-bold text-secondary">24h</div>
                      <div className="text-sm text-secondary/70">Apoio disponível</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key messages */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-card rounded-2xl border border-border hover-lift">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary fill-current" />
              </div>
              <h3 className="text-xl font-semibold text-secondary mb-3">Falar Salva Vidas</h3>
              <p className="text-muted-foreground leading-relaxed">
                Conversar sobre sentimentos e pensamentos suicidas pode ser o primeiro passo para a prevenção.
              </p>
            </div>

            <div className="text-center p-6 bg-card rounded-2xl border border-border hover-lift">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-secondary mb-3">Não Julgue</h3>
              <p className="text-muted-foreground leading-relaxed">
                Escute com empatia, sem julgamentos. Sua presença e apoio podem fazer toda a diferença.
              </p>
            </div>

            <div className="text-center p-6 bg-card rounded-2xl border border-border hover-lift">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-secondary mb-3">Busque Ajuda</h3>
              <p className="text-muted-foreground leading-relaxed">
                Procurar ajuda profissional é fundamental. Existem recursos e pessoas preparadas para ajudar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
