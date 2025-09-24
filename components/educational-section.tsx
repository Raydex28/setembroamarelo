"use client"

import React from "react"

import { useEffect, useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Brain,
  Heart,
  Users,
  AlertTriangle,
  CheckCircle,
  Phone,
  BookOpen,
  Play,
  Pause,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export default function EducationalSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("educativo")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  // Auto-play functionality
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isAutoPlay) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
      }, 5000)
    }
    return () => clearInterval(interval)
  }, [isAutoPlay])

  const slides = [
    {
      id: 1,
      title: "O que é Saúde Mental?",
      icon: Brain,
      content: {
        main: "Saúde mental é um estado de bem-estar no qual uma pessoa consegue lidar com o estresse normal da vida, trabalhar de forma produtiva e contribuir para sua comunidade.",
        points: [
          "Envolve nossos sentimentos, pensamentos e comportamentos",
          "Afeta como lidamos com o estresse e tomamos decisões",
          "É importante em todas as fases da vida",
          "Pode ser cuidada e melhorada",
        ],
      },
    },
    {
      id: 2,
      title: "Sinais de Alerta",
      icon: AlertTriangle,
      content: {
        main: "É importante reconhecer os sinais que podem indicar que alguém está passando por dificuldades emocionais:",
        points: [
          "Mudanças drásticas no humor ou comportamento",
          "Isolamento social e perda de interesse em atividades",
          "Alterações no sono ou apetite",
          "Expressão de sentimentos de desesperança",
          "Falar sobre morte ou suicídio",
          "Comportamentos de risco aumentados",
        ],
      },
    },
    {
      id: 3,
      title: "Como Ajudar",
      icon: Heart,
      content: {
        main: "Se você perceber que alguém pode estar em risco, há maneiras de oferecer apoio:",
        points: [
          "Escute sem julgamentos e com empatia",
          "Pergunte diretamente se a pessoa está pensando em se machucar",
          "Não deixe a pessoa sozinha se houver risco imediato",
          "Encoraje a busca por ajuda profissional",
          "Mantenha contato e ofereça apoio contínuo",
          "Cuide também de sua própria saúde mental",
        ],
      },
    },
    {
      id: 4,
      title: "Construindo uma Rede de Apoio",
      icon: Users,
      content: {
        main: "Uma rede de apoio forte é fundamental para a saúde mental e prevenção de crises:",
        points: [
          "Família e amigos próximos",
          "Profissionais de saúde mental",
          "Grupos de apoio e comunidades",
          "Colegas de trabalho ou estudo",
          "Líderes religiosos ou espirituais",
          "Organizações como o CVV",
        ],
      },
    },
    {
      id: 5,
      title: "Cuidados Diários",
      icon: CheckCircle,
      content: {
        main: "Pequenas ações diárias podem fazer uma grande diferença na saúde mental:",
        points: [
          "Pratique exercícios físicos regularmente",
          "Mantenha uma alimentação equilibrada",
          "Durma adequadamente (7-9 horas por noite)",
          "Pratique técnicas de relaxamento",
          "Mantenha conexões sociais",
          "Busque atividades que tragam prazer",
        ],
      },
    },
    {
      id: 6,
      title: "Onde Buscar Ajuda",
      icon: Phone,
      content: {
        main: "Existem diversos recursos disponíveis para quem precisa de apoio:",
        points: [
          "CVV 188 - Apoio emocional 24h",
          "CAPS - Centros de Atenção Psicossocial",
          "Psicólogos e psiquiatras particulares",
          "Unidades Básicas de Saúde (UBS)",
          "SAMU 192 - Para emergências",
          "Grupos de apoio online e presenciais",
        ],
      },
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const progress = ((currentSlide + 1) / slides.length) * 100

  return (
    <section id="educativo" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6 text-balance">
              Conteúdo <span className="text-primary">Educativo</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Aprenda sobre saúde mental, sinais de alerta e como oferecer apoio. Conhecimento é uma ferramenta poderosa
              na prevenção e no cuidado.
            </p>
          </div>

          {/* Presentation controls */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                className="flex items-center"
              >
                {isAutoPlay ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                {isAutoPlay ? "Pausar" : "Auto Play"}
              </Button>
              <span className="text-sm text-muted-foreground">
                {currentSlide + 1} de {slides.length}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={prevSlide}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={nextSlide}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-8">
            <Progress value={progress} className="h-2" />
          </div>

          {/* Main slide */}
          <Card className="mb-8 hover-lift">
            <CardHeader className="text-center pb-6">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                {React.createElement(slides[currentSlide].icon, {
                  className: "w-10 h-10 text-primary",
                })}
              </div>
              <CardTitle className="text-2xl sm:text-3xl text-balance">{slides[currentSlide].title}</CardTitle>
            </CardHeader>
            <CardContent className="max-w-4xl mx-auto">
              <p className="text-lg text-muted-foreground mb-8 text-center leading-relaxed">
                {slides[currentSlide].content.main}
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {slides[currentSlide].content.points.map((point, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-muted/30 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{point}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Slide navigation dots */}
          <div className="flex justify-center space-x-2 mb-12">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? "bg-primary" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>

          {/* Quick access cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover-lift">
              <CardContent className="p-6 text-center">
                <BookOpen className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-secondary mb-2">Material Educativo</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Acesse cartilhas e guias sobre prevenção ao suicídio
                </p>
                <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                  <a
                    href="/manual-oms-prevencao-suicidio.pdf"
                    download="Manual_OMS_Prevencao_Suicidio.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Baixar Materiais
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-secondary mb-2">Grupos de Apoio</h3>
                <p className="text-sm text-muted-foreground mb-4">Encontre grupos de apoio em sua região</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-transparent"
                  onClick={() => {
                    const groupsSection = document.getElementById("grupos-apoio")
                    if (groupsSection) {
                      groupsSection.scrollIntoView({ behavior: "smooth" })
                    }
                  }}
                >
                  Encontrar Grupos
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-6 text-center">
                <Phone className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-secondary mb-2">Ajuda Imediata</h3>
                <p className="text-sm text-muted-foreground mb-4">Precisa de apoio agora? Entre em contato</p>
                <Button size="sm" className="w-full bg-primary hover:bg-primary-dark text-primary-foreground" asChild>
                  <a href="tel:188">CVV 188</a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Additional resources */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-warm rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-xl font-semibold text-secondary mb-4">Recursos Adicionais</h3>
              <p className="text-secondary/80 mb-6 leading-relaxed">
                Continue aprendendo sobre saúde mental e prevenção ao suicídio. Quanto mais conhecimento compartilhamos,
                mais vidas podemos salvar.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="outline"
                  className="border-secondary text-secondary hover:bg-secondary hover:text-primary-foreground bg-transparent"
                  asChild
                >
                  <a
                    href="https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/cartilhas/2024/cartilha-prevencao-de-suicidios.pdf/view"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Cartilha Completa
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="border-secondary text-secondary hover:bg-secondary hover:text-primary-foreground bg-transparent"
                  asChild
                >
                  <a
                    href="https://www.youtube.com/playlist?list=PL1234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Vídeos Educativos
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Grupos de Apoio */}
          <div id="grupos-apoio" className="mt-16">
            <div className="bg-card border border-border rounded-2xl p-8 max-w-6xl mx-auto">
              <h3 className="text-2xl font-semibold text-secondary mb-6 text-center">Grupos de Apoio</h3>
              <p className="text-muted-foreground text-center mb-8 leading-relaxed">
                Encontre grupos de apoio em sua região. Compartilhar experiências com pessoas que passaram por situações
                similares pode ser muito reconfortante.
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="hover-lift">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-secondary mb-2">Grupo de Apoio CVV</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Reuniões presenciais e online para pessoas em situação de vulnerabilidade emocional
                    </p>
                    <div className="text-xs text-muted-foreground mb-3">
                      <strong>Local:</strong> Postos CVV em todo Brasil
                      <br />
                      <strong>Horário:</strong> Consulte o posto mais próximo
                    </div>
                    <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
                      <a href="https://www.cvv.org.br" target="_blank" rel="noopener noreferrer">
                        Saiba Mais
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover-lift">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-secondary mb-2">ABRATA - Associação Brasileira de Familiares</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Grupos para familiares e pessoas com transtornos afetivos
                    </p>
                    <div className="text-xs text-muted-foreground mb-3">
                      <strong>Local:</strong> São Paulo e outras capitais
                      <br />
                      <strong>Horário:</strong> Sábados às 14h
                    </div>
                    <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
                      <a href="https://www.abrata.org.br" target="_blank" rel="noopener noreferrer">
                        Saiba Mais
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover-lift">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-secondary mb-2">Grupo Amor Exigente</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Apoio para familiares de pessoas com dependência química e problemas comportamentais
                    </p>
                    <div className="text-xs text-muted-foreground mb-3">
                      <strong>Local:</strong> Várias cidades do Brasil
                      <br />
                      <strong>Horário:</strong> Consulte unidade local
                    </div>
                    <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
                      <a href="https://www.amorexigente.org.br" target="_blank" rel="noopener noreferrer">
                        Saiba Mais
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover-lift">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-secondary mb-2">Grupo de Apoio CAPS</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Grupos terapêuticos nos Centros de Atenção Psicossocial
                    </p>
                    <div className="text-xs text-muted-foreground mb-3">
                      <strong>Local:</strong> CAPS de sua região
                      <br />
                      <strong>Horário:</strong> Varia por unidade
                    </div>
                    <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
                      <a href="https://www.gov.br/saude" target="_blank" rel="noopener noreferrer">
                        Encontrar CAPS
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover-lift">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-secondary mb-2">Grupo Viver Bem</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Encontros para pessoas que buscam melhorar sua qualidade de vida e saúde mental
                    </p>
                    <div className="text-xs text-muted-foreground mb-3">
                      <strong>Local:</strong> Comunidades e igrejas
                      <br />
                      <strong>Horário:</strong> Consulte comunidade local
                    </div>
                    <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
                      <a href="#apoio" rel="noopener noreferrer">
                        Buscar Apoio
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover-lift">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-secondary mb-2">Grupos Online</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Comunidades virtuais de apoio mútuo e compartilhamento de experiências
                    </p>
                    <div className="text-xs text-muted-foreground mb-3">
                      <strong>Local:</strong> Plataformas digitais
                      <br />
                      <strong>Horário:</strong> 24h disponível
                    </div>
                    <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
                      <a href="https://www.cvv.org.br" target="_blank" rel="noopener noreferrer">
                        Acessar Chat
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-8 text-center">
                <p className="text-sm text-muted-foreground">
                  <strong>Importante:</strong> Antes de participar de qualquer grupo, verifique se é conduzido por
                  profissionais qualificados ou voluntários treinados.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
