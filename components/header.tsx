"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // 문의하기 섹션으로 스크롤
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
    setIsMenuOpen(false) // 모바일 메뉴 닫기
  }

  return (
    <header className="fixed top-0 w-full bg-background/80 backdrop-blur-md z-50 border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">네</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">주식회사 네모</h1>
              <p className="text-xs text-muted-foreground">신선한 콩나물 생산</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#products" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              제품소개
            </a>
            <a href="#process" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              생산과정
            </a>
            <a href="#delivery" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              배송안내
            </a>
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={scrollToContact}
            >
              문의하기
            </Button>
          </nav>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="메뉴">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <a href="#products" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              제품소개
            </a>
            <a href="#process" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              생산과정
            </a>
            <a href="#delivery" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              배송안내
            </a>
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 w-full"
              onClick={scrollToContact}
            >
              문의하기
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
