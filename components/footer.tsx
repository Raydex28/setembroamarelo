"use client"

import { Heart, Phone, Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: "Início", href: "#inicio" },
    { name: "Sobre", href: "#sobre" },
    { name: "Apoio", href: "#apoio" },
    { name: "Depoimentos", href: "#depoimentos" },
    { name: "Galeria", href: "#galeria" },
    { name: "Educativo", href: "#educativo" },
  ]

  const supportContacts = [
    { name: "CVV", phone: "188", description: "24h todos os dias" },
    { name: "SAMU", phone: "192", description: "Emergências médicas" },
    { name: "Polícia Militar", phone: "190", description: "Emergências gerais" },
  ]

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "YouTube", icon: Youtube, href: "#" },
  ]

  return (
    <footer className="bg-amber-50/80 text-gray-800">
      {/* Emergency banner */}
      <div className="bg-primary text-primary-foreground py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5" />
              <span className="font-semibold">Precisa de ajuda imediata?</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a href="tel:188" className="font-bold text-lg hover:underline">
                CVV 188
              </a>
              <span className="text-sm opacity-90">Ligação gratuita 24h</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand section */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="w-8 h-8 text-primary fill-current" />
                <div>
                  <div className="font-bold text-xl text-primary">Setembro</div>
                  <div className="font-bold text-xl">Amarelo</div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                Campanha de conscientização sobre a prevenção do suicídio e valorização da vida. Juntos, podemos fazer a
                diferença.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-white/60 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-primary">Navegação</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-700 hover:text-primary transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support contacts */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-primary">Contatos de Emergência</h3>
              <div className="space-y-4">
                {supportContacts.map((contact) => (
                  <div key={contact.name} className="flex items-start space-x-3">
                    <Phone className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-primary">{contact.phone}</div>
                      <div className="text-sm text-gray-700">{contact.name}</div>
                      <div className="text-xs text-gray-600">{contact.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-primary">Recursos</h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://www.cvv.org.br"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:text-primary transition-colors"
                  >
                    Site do CVV
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.gov.br/saude"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:text-primary transition-colors"
                  >
                    Ministério da Saúde
                  </a>
                </li>
                <li>
                  <a href="#galeria" className="text-gray-700 hover:text-primary transition-colors">
                    Material para Redes Sociais
                  </a>
                </li>
                <li>
                  <a href="#educativo" className="text-gray-700 hover:text-primary transition-colors">
                    Conteúdo Educativo
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="border-t border-amber-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-700 text-sm">© {currentYear} Setembro Amarelo. Todos os direitos reservados.</p>
              <p className="text-gray-600 text-xs mt-1">Desenvolvido com ❤️ para salvar vidas</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm">
              <span className="text-gray-700">Em parceria com:</span>
              <div className="flex items-center space-x-4">
                <span className="text-primary font-semibold">CVV</span>
                <span className="text-gray-400">•</span>
                <span className="text-primary font-semibold">SUS</span>
                <span className="text-gray-400">•</span>
                <span className="text-primary font-semibold">CAPS</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final message */}
      <div className="bg-amber-100/60 py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary font-medium text-lg mb-2">Lembre-se: Você não está sozinho</p>
          <p className="text-gray-700 text-sm">
            Se você ou alguém que conhece está passando por dificuldades, busque ajuda. Conversar pode salvar vidas.
          </p>
        </div>
      </div>
    </footer>
  )
}
