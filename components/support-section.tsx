"use client"

import { useEffect, useState } from "react"
import { Phone, MessageCircle, Globe, Clock, MapPin, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function SupportSection() {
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

    const element = document.getElementById("apoio")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  const supportContacts = [
    {
      name: "CVV - Centro de Valorização da Vida",
      phone: "188",
      description: "Apoio emocional e prevenção do suicídio",
      availability: "24 horas, todos os dias",
      methods: ["Telefone", "Chat", "E-mail"],
      website: "https://www.cvv.org.br",
      isMain: true,
    },
    {
      name: "CAPS - Centro de Atenção Psicossocial",
      phone: "Varia por região",
      description: "Atendimento em saúde mental pelo SUS",
      availability: "Segunda a sexta, 8h às 18h",
      methods: ["Presencial", "Telefone"],
      website: "https://www.gov.br/saude",
      isMain: false,
    },
    {
      name: "SAMU",
      phone: "192",
      description: "Emergências médicas e psiquiátricas",
      availability: "24 horas, todos os dias",
      methods: ["Telefone", "Emergência"],
      website: "https://www.saude.gov.br/samu",
      isMain: false,
    },
  ]

  const onlineResources = [
    {
      name: "Mapa da Saúde Mental",
      description: "Encontre serviços de saúde mental próximos a você",
      url: "https://www.gov.br/saude",
      icon: MapPin,
    },
    {
      name: "Cartilha de Prevenção",
      description: "Material educativo sobre prevenção ao suicídio",
      url: "#educativo",
      icon: Globe,
    },
    {
      name: "Chat CVV",
      description: "Conversa online com voluntários treinados",
      url: "https://www.cvv.org.br",
      icon: MessageCircle,
    },
  ]

  return (
    <section id="apoio" className="py-20 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6 text-balance">
              <span className="text-primary">Busque Ajuda</span> Agora
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Você não precisa enfrentar isso sozinho. Existem pessoas preparadas e dispostas a ajudar. Buscar apoio é
              um ato de coragem e o primeiro passo para se sentir melhor.
            </p>
          </div>

          {/* Emergency contact - CVV 188 */}
          <div className="mb-12">
            <Card className="bg-primary/5 border-primary/20 hover-lift">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-10 h-10 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl text-secondary">Precisa de ajuda imediata?</CardTitle>
                <CardDescription className="text-lg">
                  Ligue agora para o CVV - Centro de Valorização da Vida
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-6">
                  <div className="text-6xl font-bold text-primary mb-2">188</div>
                  <div className="text-muted-foreground">Ligação gratuita</div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-4 text-lg font-semibold rounded-full hover-lift"
                    asChild
                  >
                    <a href="tel:188" className="flex items-center">
                      <Phone className="w-5 h-5 mr-2" />
                      Ligar Agora
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg font-semibold rounded-full hover-lift bg-transparent"
                    asChild
                  >
                    <a
                      href="https://www.cvv.org.br"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Chat Online
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </div>
                <div className="flex items-center justify-center text-muted-foreground">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>24 horas por dia, todos os dias do ano</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Support contacts */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {supportContacts.map((contact, index) => (
              <Card key={index} className={`hover-lift ${contact.isMain ? "border-primary/50" : ""}`}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Phone className={`w-6 h-6 ${contact.isMain ? "text-primary" : "text-muted-foreground"}`} />
                    {contact.isMain && (
                      <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-semibold">
                        Principal
                      </span>
                    )}
                  </div>
                  <CardTitle className="text-lg text-balance">{contact.name}</CardTitle>
                  <CardDescription>{contact.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="font-semibold text-primary text-xl">{contact.phone}</div>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 mr-2" />
                    {contact.availability}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {contact.methods.map((method, methodIndex) => (
                      <span key={methodIndex} className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full">
                        {method}
                      </span>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                    <a
                      href={contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center"
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      Saiba Mais
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Online resources */}
          <div>
            <h3 className="text-2xl font-bold text-secondary text-center mb-8">Recursos Online</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {onlineResources.map((resource, index) => (
                <Card key={index} className="hover-lift cursor-pointer" asChild>
                  <a
                    href={resource.url}
                    target={resource.url.startsWith("http") ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                  >
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <resource.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h4 className="font-semibold text-secondary mb-2">{resource.name}</h4>
                      <p className="text-sm text-muted-foreground">{resource.description}</p>
                      <ExternalLink className="w-4 h-4 text-primary mx-auto mt-3" />
                    </CardContent>
                  </a>
                </Card>
              ))}
            </div>
          </div>

          {/* Important message */}
          <div className="mt-16 text-center">
            <div className="bg-card border border-border rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-xl font-semibold text-secondary mb-4">Lembre-se</h3>
              <p className="text-muted-foreground leading-relaxed">
                Se você está pensando em se machucar ou está preocupado com alguém que pode estar em risco, não hesite
                em buscar ajuda. Conversar com um profissional ou voluntário treinado pode fazer toda a diferença.{" "}
                <strong className="text-primary">Você é importante e sua vida tem valor.</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
