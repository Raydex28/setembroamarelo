"use client"

import { useEffect, useState } from "react"
import { Download, Share2, Heart, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function GallerySection() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("galeria")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  const artworks = [
    {
      id: 1,
      title: "Você não está sozinho",
      description: "Arte digital com mensagem de apoio e esperança",
      category: "poster",
      image: "/setembro-amarelo-poster-voce-nao-esta-sozinho.jpg",
      downloadUrl: "#",
      socialText: "Você não está sozinho - Setembro Amarelo",
    },
    {
      id: 2,
      title: "Falar Salva Vidas",
      description: "Campanha sobre a importância do diálogo",
      category: "social",
      image: "/setembro-amarelo-falar-salva-vidas-social-media.jpg",
      downloadUrl: "#",
      socialText: "Falar Salva Vidas - Setembro Amarelo",
    },
    {
      id: 3,
      title: "CVV 188",
      description: "Card informativo sobre o Centro de Valorização da Vida",
      category: "info",
      image: "/cvv-188-setembro-amarelo-centro-valorizacao-vida.jpg",
      downloadUrl: "#",
      socialText: "CVV 188 - Ligue e busque ajuda",
    },
    {
      id: 5,
      title: "Rede de Apoio",
      description: "Ilustração sobre a importância da rede de apoio",
      category: "poster",
      image: "/setembro-amarelo-rede-apoio-familia-amigos.jpg",
      downloadUrl: "#",
      socialText: "Construa sua rede de apoio - Setembro Amarelo",
    },
    {
      id: 6,
      title: "Saúde Mental Importa",
      description: "Arte para conscientização sobre saúde mental",
      category: "social",
      image: "/saude-mental-importa-setembro-amarelo-cuidado.jpg",
      downloadUrl: "#",
      socialText: "Saúde Mental Importa - Setembro Amarelo",
    },
    {
      id: 7,
      title: "Busque Ajuda",
      description: "Call to action para buscar ajuda profissional",
      category: "poster",
      image: "/setembro-amarelo-busque-ajuda-profissional.jpg",
      downloadUrl: "#",
      socialText: "Busque Ajuda - Você merece cuidado",
    },
    {
      id: 8,
      title: "Esperança",
      description: "Mensagem de esperança e renovação",
      category: "social",
      image: "/setembro-amarelo-esperanca-renovacao-vida.jpg",
      downloadUrl: "#",
      socialText: "Sempre há esperança - Setembro Amarelo",
    },
  ]

  const categories = [
    { id: "all", name: "Todos", count: artworks.length },
    { id: "poster", name: "Posters", count: artworks.filter((art) => art.category === "poster").length },
    { id: "social", name: "Redes Sociais", count: artworks.filter((art) => art.category === "social").length },
    { id: "info", name: "Informativos", count: artworks.filter((art) => art.category === "info").length },
  ]

  const filteredArtworks = filter === "all" ? artworks : artworks.filter((art) => art.category === filter)

  const handleDownload = (artwork: (typeof artworks)[0]) => {
    // Simulate download
    console.log(`Downloading: ${artwork.title}`)
  }

  const handleShare = async (artwork: (typeof artworks)[0]) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: artwork.title,
          text: artwork.socialText,
          url: window.location.href,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(`${artwork.socialText} - ${window.location.href}`)
    }
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredArtworks.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + filteredArtworks.length) % filteredArtworks.length)
    }
  }

  return (
    <section id="galeria" className="py-20 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6 text-balance">
              Galeria de <span className="text-primary">Artes Digitais</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Compartilhe essas artes em suas redes sociais e ajude a espalhar a mensagem de prevenção e valorização da
              vida. Cada compartilhamento pode salvar uma vida.
            </p>
          </div>

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={filter === category.id ? "default" : "outline"}
                onClick={() => setFilter(category.id)}
                className={`rounded-full ${
                  filter === category.id
                    ? "bg-primary text-primary-foreground"
                    : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>

          {/* Gallery grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {filteredArtworks.map((artwork, index) => (
              <Card key={artwork.id} className="group overflow-hidden hover-lift cursor-pointer">
                <div className="relative aspect-square">
                  <img
                    src={artwork.image || "/placeholder.svg"}
                    alt={artwork.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onClick={() => setSelectedImage(index)}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Heart className="w-6 h-6 text-white drop-shadow-lg" />
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-secondary mb-1 text-balance">{artwork.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{artwork.description}</p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDownload(artwork)}
                      className="flex-1 text-xs"
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Baixar
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleShare(artwork)} className="flex-1 text-xs">
                      <Share2 className="w-3 h-3 mr-1" />
                      Compartilhar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Usage guidelines */}
          <div className="bg-card border border-border rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-xl font-semibold text-secondary mb-4 text-center">Como Usar as Artes</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-secondary mb-2">Permitido:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Compartilhar em redes sociais</li>
                  <li>• Usar em campanhas educativas</li>
                  <li>• Imprimir para uso pessoal</li>
                  <li>• Adaptar as cores se necessário</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-secondary mb-2">Não Permitido:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Uso comercial sem autorização</li>
                  <li>• Remover créditos da campanha</li>
                  <li>• Alterar a mensagem principal</li>
                  <li>• Usar para fins inadequados</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image modal */}
      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl w-full p-0">
          {selectedImage !== null && (
            <>
              <DialogHeader className="p-6 pb-0">
                <DialogTitle className="text-balance">{filteredArtworks[selectedImage].title}</DialogTitle>
              </DialogHeader>
              <div className="relative">
                <img
                  src={filteredArtworks[selectedImage].image || "/placeholder.svg"}
                  alt={filteredArtworks[selectedImage].title}
                  className="w-full h-auto max-h-[70vh] object-contain"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
              <div className="p-6 pt-0">
                <p className="text-muted-foreground mb-4">{filteredArtworks[selectedImage].description}</p>
                <div className="flex gap-4">
                  <Button
                    onClick={() => handleDownload(filteredArtworks[selectedImage])}
                    className="bg-primary hover:bg-primary-dark text-primary-foreground"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Baixar Arte
                  </Button>
                  <Button variant="outline" onClick={() => handleShare(filteredArtworks[selectedImage])}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Compartilhar
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
