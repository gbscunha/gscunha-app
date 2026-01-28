"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"
import { talkCategories, talks, contactInfo } from "@/config"
import { Mail, MapPin, Globe } from "lucide-react"

export default function TalksSection() {
  const { t } = useLanguage()

  // Don't render if no talks configured
  if (talks.length === 0) {
    return null
  }

  // Group talks by category
  const talksByCategory = talkCategories.map(category => ({
    ...category,
    talks: talks.filter(talk => talk.category === category.id)
  })).filter(category => category.talks.length > 0)

  // Get icon based on category index
  const getCategoryIcon = (index: number) => {
    const icons = [
      <MapPin key="mappin" className="w-6 h-6 mr-2 text-blue-400" />,
      <Globe key="globe" className="w-6 h-6 mr-2 text-purple-400" />
    ]
    return icons[index % icons.length]
  }

  const getCategoryColor = (index: number) => {
    const colors = ["blue", "purple", "cyan", "green"]
    return colors[index % colors.length]
  }

  return (
    <section id="talks" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">{t("talks.title")}</h2>
        </div>

        <div className={`grid grid-cols-1 lg:grid-cols-${Math.min(talksByCategory.length + 1, 3)} gap-12`}>
          {/* Speaker Image and Description */}
          <div className="lg:col-span-1">
            <Card className="glass p-6 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20 group">
              <div className="mb-4">
                <div className="w-full h-48 rounded-lg overflow-hidden mb-4 relative">
                  <Image
                    src="/images/talks.jpg"
                    alt="Speaker at conference"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              <p 
                className="text-white/75 leading-relaxed mb-6 group-hover:text-white/90 transition-colors duration-300"
                dangerouslySetInnerHTML={{ __html: t("talks.description") }}
              />

              <Button 
                className="w-full glass glass-hover border border-white/20 hover:border-cyan-400/60 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/20 group/btn"
                onClick={() => {
                  if (contactInfo.email) {
                    window.location.href = `mailto:${contactInfo.email}?subject=Talk/Workshop Request`
                  }
                }}
              >
                <Mail className="w-5 h-5 mr-2 transition-transform duration-300 group-hover/btn:rotate-12 group-hover/btn:text-cyan-400" />
                {t("talks.cta")}
              </Button>
            </Card>
          </div>

          {/* Talk Categories */}
          {talksByCategory.map((category, categoryIndex) => {
            const color = getCategoryColor(categoryIndex)
            return (
              <div key={category.id} className="lg:col-span-1">
                <Card className={`glass p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-${color}-500/20 group`}>
                  <div className="flex items-center justify-center mb-6">
                    {getCategoryIcon(categoryIndex)}
                    <h3 className={`text-2xl font-bold text-center text-white group-hover:text-${color}-400 transition-colors duration-300`}>
                      {t(category.labelKey)}
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {category.talks.map((talk, talkIndex) => (
                      <div
                        key={talkIndex}
                        className="flex items-start space-x-2 text-white/75 hover:text-white hover:translate-x-2 transition-all duration-300"
                      >
                        <span className={`text-sm mt-1 text-${color}-400`}>•</span>
                        {talk.url ? (
                          <a 
                            href={talk.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className={`text-sm hover:text-${color}-300 transition-colors duration-200`}
                          >
                            {talk.name}
                          </a>
                        ) : (
                          <span className={`text-sm hover:text-${color}-300 transition-colors duration-200`}>
                            {talk.name}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
