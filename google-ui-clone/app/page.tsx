"use client"

import { Search } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"

export default function GroogleHomepage() {
  const [showWarning, setShowWarning] = useState(false)
  const [isPulsing, setIsPulsing] = useState(false)

  useEffect(() => {
    if (showWarning) {
      const timer = setTimeout(() => {
        setShowWarning(false)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [showWarning])

  const handleEditAttempt = () => {
    setShowWarning(true)
    setIsPulsing(true)
    setTimeout(() => setIsPulsing(false), 3000)
  }

  const handleClickOutside = () => {
    if (showWarning) {
      setShowWarning(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdfdfd]" onClick={handleClickOutside}>
      <div className="flex flex-col items-center w-full max-w-2xl px-4">
        <div className="mb-7">
          <Image src="/logo.svg" alt="Groogle" width={257} height={85} priority className="w-auto h-auto" />
        </div>

        <div className="relative w-full mb-4" onClick={(e) => e.stopPropagation()}>
          <div
            className={`flex items-center gap-2 w-full px-5 py-3.5 rounded-full border-2 shadow-[0_1px_6px_rgba(32,33,36,0.08)] hover:shadow-[0_1px_6px_rgba(32,33,36,0.2)] transition-all duration-600 bg-white ${
              showWarning ? "border-[#ea4335]" : "border-[#dfe1e5]"
            } ${isPulsing ? "animate-pulse-border" : ""}`}
          >
            <Search className="h-5 w-5 text-[#9aa0a6] flex-shrink-0" />
            <input
              type="text"
              defaultValue="Oliver Edwards"
              className="flex-1 text-[#3c4043] text-base outline-none bg-transparent"
              placeholder="Search Groogle"
              onFocus={handleEditAttempt}
              onKeyDown={(e) => {
                if (e.key !== "Tab" && e.key !== "Enter") {
                  e.preventDefault()
                  handleEditAttempt()
                }
              }}
              readOnly
            />
            <div className="gai-mode-button relative flex-shrink-0">
              <button className="relative z-10 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full text-[#5f6368] text-sm">
                <Search className="h-4 w-4" />
                <span>GAI Mode</span>
              </button>
            </div>
          </div>
          {showWarning && (
            <div className="absolute top-full mt-3 left-0 text-[#ea4335] text-sm text-center w-full transition-opacity duration-600">
              This site is only for searching for Oliver Edwards
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-8">
          <Link href="/search?q=Oliver+Edwards">
            <button className="px-4 py-2.5 bg-[#f8f9fa] hover:bg-[#f1f3f4] hover:border-[#dadce0] text-[#3c4043] text-sm rounded border border-[#f8f9fa] shadow-[0_1px_1px_rgba(0,0,0,0.1)] transition-all">
              Groogle Search
            </button>
          </Link>
          <Link href="/search?q=Oliver+Edwards">
            <button className="px-4 py-2.5 bg-[#f8f9fa] hover:bg-[#f1f3f4] hover:border-[#dadce0] text-[#3c4043] text-sm rounded border border-[#f8f9fa] shadow-[0_1px_1px_rgba(0,0,0,0.1)] transition-all">
              I'm Feeling Lucky
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
