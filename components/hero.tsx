"use client"

import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export function Hero() {
  // 스크롤 함수: 부드러운 스크롤 애니메이션
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  // 문의하기 섹션으로 스크롤
  const scrollToContact = () => {
    scrollToSection("contact")
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(/콩나물_이미지.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center pt-20">
        <div className="inline-flex items-center gap-2 bg-secondary/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-secondary-foreground" />
          <span className="text-sm font-medium text-secondary-foreground">매일 신선하게 생산합니다</span>
        </div>

        <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
          자연의 신선함을
          <br />
          <span className="text-primary">매일 식탁에</span>
        </h2>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty leading-relaxed">
          인천대공원에서 정성스럽게 키운 콩나물을 당일 채취하여 신선하게 배송합니다.
          <br />
          자연의 맛 그대로, 건강한 식탁을 위한 최선의 선택입니다.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-base"
            onClick={() => scrollToSection("products")}
          >
            제품 둘러보기
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-base bg-transparent"
            onClick={() => scrollToSection("process")}
          >
            생산과정 보기
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-base bg-transparent"
            onClick={scrollToContact}
          >
            문의하기
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto">
          <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border">
            <div className="text-3xl font-bold text-primary mb-2">당일</div>
            <div className="text-sm text-muted-foreground">주문 당일 채취</div>
          </div>
          <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border">
            <div className="text-3xl font-bold text-primary mb-2">4종</div>
            <div className="text-sm text-muted-foreground">다양한 콩나물</div>
          </div>
          <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border">
            <div className="text-3xl font-bold text-primary mb-2">당일</div>
            <div className="text-sm text-muted-foreground">당일 신선 배송</div>
          </div>
        </div>
      </div>
    </section>
  )
}
