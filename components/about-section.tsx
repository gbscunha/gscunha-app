"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { aboutConfig, contactInfo, siteConfig } from "@/config"
import { MessageCircle } from "lucide-react"

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const { t, tArray } = useLanguage()

  const renderBioWithLinks = (text: string) => {
    // Replace link placeholders with actual JSX links
    let processedText = text
    
    aboutConfig.highlightedLinks.forEach(link => {
      const placeholder = link.placeholder.replace(/[[\]]/g, '\\$&')
      const regex = new RegExp(placeholder, 'g')
      processedText = processedText.replace(
        regex,
        `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="text-white hover:text-white/80 underline underline-offset-2 transition-colors">${link.label}</a>`
      )
    })

    return <span dangerouslySetInnerHTML={{ __html: processedText }} />
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    const element = document.getElementById("about")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const bioParagraphs = tArray("about.bio")

  return (
    <section id="about" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black to-gray-900"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative group">
                <div className="absolute -inset-4 glass rounded-full opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <Image
                  src={aboutConfig.profileImage}
                  alt={`${siteConfig.author.name} - Professional headshot`}
                  width={400}
                  height={400}
                  className="relative rounded-full border-4 border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
                />
              </div>
            </div>

            {/* About Content */}
            <div className="space-y-6 text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
                {t("about.title")} – {siteConfig.author.name}
              </h2>

              <div className="space-y-4 text-white/75 leading-relaxed">
                {bioParagraphs.map((paragraph, index) => (
                  <p key={index}>{renderBioWithLinks(paragraph)}</p>
                ))}
              </div>

              {/* Certifications */}
              {aboutConfig.certifications.length > 0 && (
                <div className="flex justify-center lg:justify-start items-center gap-6 mt-8">
                  {aboutConfig.certifications.map((cert, index) => (
                    <a
                      key={index}
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-80 transition-opacity"
                    >
                      <Image
                        src={cert.image}
                        alt={`${cert.name} - ${cert.issuer}`}
                        width={240}
                        height={240}
                        className="hover:scale-105 transition-transform duration-300"
                      />
                    </a>
                  ))}
                </div>
              )}

              <div className="flex justify-center lg:justify-start">
                <Button
                  className="glass glass-hover border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 mt-8 group transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-white/10"
                  onClick={() => {
                    if (contactInfo.whatsappLink) {
                      window.open(contactInfo.whatsappLink, "_blank")
                    } else if (contactInfo.email) {
                      window.location.href = `mailto:${contactInfo.email}`
                    }
                  }}
                >
                  <MessageCircle className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                  {t("about.cta")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
