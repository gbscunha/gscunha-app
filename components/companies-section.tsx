"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { companies } from "@/config"
import Image from "next/image"

export default function CompaniesSection() {
  const { t } = useLanguage()

  // Don't render if no companies configured
  if (companies.length === 0) {
    return null
  }

  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className={`grid grid-cols-1 ${companies.length > 1 ? 'lg:grid-cols-2' : ''} gap-12`}>
          {companies.map((company) => (
            <div key={company.id} className="space-y-6">
              <div className="flex justify-center mb-6">
                <Image
                  src={company.logo}
                  alt={`${company.name} Logo`}
                  width={120}
                  height={60}
                  className="opacity-90 hover:opacity-100 transition-opacity duration-300"
                />
              </div>

              <p 
                className="text-white/75 leading-relaxed mb-6"
                dangerouslySetInnerHTML={{ __html: t(`${company.translationKey}.description`) }}
              />

              {/* Video Embed */}
              {company.videoEmbed && (
                <div className="mb-6">
                  <div style={{ position: "relative", paddingTop: "56.25%" }}>
                    <iframe
                      src={company.videoEmbed}
                      loading="lazy"
                      style={{ border: 0, position: "absolute", top: 0, height: "100%", width: "100%" }}
                      allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;"
                      allowFullScreen={true}
                      className="rounded-lg"
                    />
                  </div>
                </div>
              )}

              <Button
                className="glass glass-hover border border-white/20 hover:border-white/40 text-white font-semibold px-6 py-3 transition-all duration-300 hover:scale-105"
                onClick={() => window.open(company.url, "_blank")}
              >
                {t(`${company.translationKey}.button`)}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
