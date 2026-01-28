"use client"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { ChevronDown } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { heroConfig } from "@/config"

export default function HeroSection() {
  const { t, tArray, language } = useLanguage()

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
  }

  const heroCards = tArray("hero.cards")

  // Map position to CSS classes
  const positionClasses = {
    "top-left": "absolute -top-8 sm:-top-12 -left-4 sm:-left-8 animate-float-1 transform rotate-12",
    "bottom-left": "absolute top-12 sm:top-16 -left-4 sm:-left-8 animate-float-2 transform -rotate-6",
    "top-right": "absolute -top-8 sm:-top-12 -right-4 sm:-right-8 animate-float-3 transform rotate-6",
    "bottom-right": "absolute -bottom-12 sm:-bottom-16 right-1/4 animate-float-1 transform rotate-3",
  }

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden pt-16 md:pt-0">
      {/* Background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(${heroConfig.backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <div>
          {/* Profile Introduction */}
          <div className="flex items-center justify-center mb-4 sm:mb-8">
            <div className="glass rounded-full p-1 mr-3 sm:mr-4">
              <Image
                src={heroConfig.profileImage}
                alt="Profile photo"
                width={40}
                height={40}
                className="rounded-full sm:w-[60px] sm:h-[60px]"
              />
            </div>
            <div className="text-center">
              <p 
                className="text-sm sm:text-lg text-white/75"
                dangerouslySetInnerHTML={{ __html: t("hero.greeting") }}
              />
            </div>
          </div>

          <div className="relative mb-6 sm:mb-12">
            <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white px-2 mb-4">
              <span dangerouslySetInnerHTML={{ __html: t("hero.title") }} />
              <br />
              <span 
                className="text-sm sm:text-lg md:text-xl lg:text-2xl font-normal text-white/90 block mt-4"
                dangerouslySetInnerHTML={{ __html: t("hero.subtitle") }}
              />
            </h1>

            {/* Floating Icons */}
            {heroConfig.floatingIcons.map((icon, index) => (
              <div key={index} className={positionClasses[icon.position]}>
                <div className="glass glass-hover rounded-xl sm:rounded-2xl p-2 sm:p-4 w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center">
                  <Image
                    src={icon.image}
                    alt={icon.alt}
                    width={20}
                    height={20}
                    className="sm:w-[32px] sm:h-[32px] md:w-[40px] md:h-[40px]"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-12 px-2">
            {heroConfig.statsCards.map((card, index) => (
              <Card key={index} className="glass glass-hover p-3 sm:p-6 text-center group">
                <div className="flex items-start justify-center space-x-2 sm:space-x-3">
                  <div className="text-lg sm:text-2xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
                    {card.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-xs sm:text-base">
                      {heroCards[index] || ""}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Scroll Button */}
          <div className="flex justify-center">
            <button
              onClick={scrollToAbout}
              className="animate-gentle-bounce hover:scale-105 transition-all duration-500 group"
            >
              <div className="glass glass-hover rounded-full p-2 sm:p-4 w-10 h-10 sm:w-16 sm:h-16 flex items-center justify-center">
                <ChevronDown className="w-5 h-5 sm:w-8 sm:h-8 text-white group-hover:text-white/80 transition-colors duration-300" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
