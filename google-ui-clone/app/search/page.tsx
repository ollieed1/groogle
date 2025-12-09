"use client"

import { Search, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState, useRef, useEffect } from "react"

export default function SearchResults() {
  const [activeTab, setActiveTab] = useState("all")
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 })
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({})
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  // Sample images with varying aspect ratios for masonry layout
  const images = [
    { src: "/placeholder.jpg", width: 400, height: 600 },
    { src: "/placeholder-user.jpg", width: 400, height: 300 },
    { src: "/placeholder-logo.png", width: 400, height: 400 },
    { src: "/placeholder-logo.svg", width: 400, height: 500 },
    { src: "/images/groogle-logo.jpg", width: 400, height: 250 },
    { src: "/images/groog2v0.png", width: 400, height: 700 },
    { src: "/placeholder.jpg", width: 400, height: 350 },
    { src: "/placeholder-user.jpg", width: 400, height: 450 },
    { src: "/placeholder-logo.png", width: 400, height: 380 },
    { src: "/placeholder-logo.svg", width: 400, height: 550 },
    { src: "/images/groogle-logo.jpg", width: 400, height: 320 },
    { src: "/images/groog2v0.png", width: 400, height: 480 },
  ]

  const tabs = [
    {
      id: "ai-mode",
      label: "AI Mode",
      iconDefault: "/icons/ai-mode-default.svg",
      iconSelected: "/icons/ai-mode-default.svg",
      color: "bg-gradient-to-r from-[#4285f4] via-[#ea4335] to-[#fbbc05]",
      textColor: "#202124",
    },
    {
      id: "all",
      label: "All",
      iconDefault: "/icons/search-default.svg",
      iconSelected: "/icons/search-default.svg",
      color: "bg-[#202124]",
      textColor: "#202124",
    },
    {
      id: "images",
      label: "Images",
      iconDefault: "/icons/images-default.svg",
      iconSelected: "/icons/images-selected.svg",
      color: "bg-[#4285f4]",
      textColor: "#4285f4",
    },
    {
      id: "videos",
      label: "Videos",
      iconDefault: "/icons/videos-default.svg",
      iconSelected: "/icons/videos-selected.svg",
      color: "bg-[#ea4335]",
      textColor: "#ea4335",
    },
    {
      id: "news",
      label: "News",
      iconDefault: "/icons/news-default.svg",
      iconSelected: "/icons/news-selected.svg",
      color: "bg-[#fbbc05]",
      textColor: "#fbbc05",
    },
    {
      id: "work",
      label: "Work",
      iconDefault: "/icons/work-default.svg",
      iconSelected: "/icons/work-selected.svg",
      color: "bg-[#34a853]",
      textColor: "#34a853",
    },
  ]

  const rightLinks = [
    { id: "contact", label: "Contact" },
    { id: "settings", label: "Settings" },
    { id: "tools", label: "Tools" },
  ]

  const [activeRightLink, setActiveRightLink] = useState<string | null>(null)

  useEffect(() => {
    const activeTabElement = tabRefs.current[activeTab]
    if (activeTabElement) {
      const { offsetLeft, offsetWidth } = activeTabElement
      setIndicatorStyle({ left: offsetLeft, width: Math.max(offsetWidth, 60) })
    }
  }, [activeTab])

  // Close lightbox on ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null)
      }
    }
    if (selectedImage) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [selectedImage])

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-[#e8eaed]">
        <div className="max-w-[1400px] mx-auto px-6">
          {/* Top Row: Logo and Search Bar */}
          <div className="flex items-center gap-8 pt-3 pb-4">
            <Link href="/" className="flex-shrink-0">
              <Image src="/logo.svg" alt="Groogle" width={92} height={30} priority className="w-auto h-[30px]" />
            </Link>

            <div className="flex-1 max-w-2xl">
              <div className="flex items-center gap-3 w-full px-4 py-2 rounded-full border border-[#dfe1e5] shadow-sm hover:shadow-md transition-shadow bg-white">
                <Search className="h-5 w-5 text-[#9aa0a6] flex-shrink-0" />
                <input
                  type="text"
                  defaultValue="Oliver Edwards"
                  className="flex-1 text-[#3c4043] text-sm outline-none bg-transparent"
                  placeholder="Search Groogle"
                />
                <button className="p-1 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="h-4 w-4 text-[#70757a]" />
                </button>
                <div className="h-6 w-px bg-[#dfe1e5]" />
                <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
                  <Search className="h-5 w-5 text-[#4285f4]" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Row: Navigation Tabs (left) and Right Links (right) on same level */}
          <div className="flex items-center justify-between">
            {/* Navigation Tabs - Left Justified */}
            <nav className="pb-0">
              <div className="relative flex items-center gap-8">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => (tabRefs.current[tab.id] = el)}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative pb-3 text-[14px] inline-flex items-center gap-2 transition-colors ${
                        isActive ? "font-medium" : "text-[#5f6368] hover:text-[#202124]"
                      }`}
                      style={{ color: isActive ? tab.textColor : undefined }}
                    >
                      <Image
                        src={isActive ? tab.iconSelected : tab.iconDefault}
                        alt={tab.label}
                        width={16}
                        height={16}
                        className="w-4 h-4"
                        style={{ strokeWidth: "1px" }}
                      />
                      {tab.label}
                    </button>
                  )
                })}
                <div
                  className={`absolute bottom-0 h-[3px] rounded-full transition-all duration-300 ease-in-out ${
                    tabs.find((t) => t.id === activeTab)?.color
                  }`}
                  style={{
                    left: `${indicatorStyle.left}px`,
                    width: `${indicatorStyle.width}px`,
                  }}
                />
              </div>
            </nav>

            {/* Right Side Links - Right Justified */}
            <div className="flex items-center gap-6 text-[14px] pb-0">
              {rightLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => setActiveRightLink(link.id)}
                  className={`relative pb-3 transition-colors ${
                    activeRightLink === link.id ? "text-[#202124] font-medium" : "text-[#5f6368] hover:text-[#202124]"
                  }`}
                >
                  {link.label}
                  {activeRightLink === link.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1a73e8] rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-[1400px] mx-auto px-6 py-6">
        {activeTab === "images" ? (
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4">
            {images.map((img, index) => (
              <div
                key={`${img.src}-${index}`}
                className="mb-4 break-inside-avoid cursor-pointer group"
                onClick={() => setSelectedImage(img.src)}
              >
                <div className="relative overflow-hidden rounded-lg border border-[#e8eaed] bg-white hover:shadow-lg transition-shadow">
                  <Image
                    src={img.src}
                    alt={`Image ${index + 1}`}
                    width={img.width}
                    height={img.height}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-[#70757a] text-sm">Results will appear here...</div>
        )}
      </main>

      {/* Lightbox Overlay */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-[90vw] max-h-[90vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
              aria-label="Close"
            >
              <X className="h-8 w-8" />
            </button>
            <Image
              src={selectedImage}
              alt="Full size"
              width={1200}
              height={1200}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              priority
            />
          </div>
        </div>
      )}
    </div>
  )
}
