"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Sprout, Droplets, Timer, PackageCheck, Play, Image as ImageIcon } from "lucide-react"

const steps = [
  {
    icon: Sprout,
    title: "파종",
    description: "엄선된 품질의 콩을 선별하여 깨끗한 환경에서 파종합니다.",
    color: "text-primary",
    image: "/process-파종.jpg",
    video: "/process-파종.mp4",
  },
  {
    icon: Droplets,
    title: "물주기",
    description: "최적의 온도와 습도를 유지하며 정기적으로 물을 공급합니다.",
    color: "text-secondary",
    image: "/process-물주기.jpg",
    video: "/process-물주기.mp4",
  },
  {
    icon: Timer,
    title: "생육관리",
    description: "콩나물 종류에 따라 4-7일간 세심하게 관리합니다.",
    color: "text-chart-3",
    image: "/process-생육관리.jpg",
    video: "/process-생육관리.mp4",
  },
  {
    icon: PackageCheck,
    title: "수확 & 포장",
    description: "당일 채취하여 신선도를 유지하며 위생적으로 포장합니다.",
    color: "text-chart-2",
    image: "/process-수확포장.jpg",
    video: "/process-수확포장.mp4",
  },
]

export function Process() {
  const [activeStep, setActiveStep] = useState<number | null>(null)
  const [mediaType, setMediaType] = useState<"image" | "video">("image")

  return (
    <section id="process" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">정성스러운 생산과정</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            각 콩나물의 특성에 맞춰 최적의 기간 동안 재배하여 최상의 품질을 보장합니다
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon
            const hasMedia = step.image || step.video
            return (
              <div key={step.title} className="relative">
                <Card className="text-center h-full border border-border hover:shadow-md transition-shadow">
                  <CardContent className="p-8">
                    <div className="relative mb-6">
                      <div
                        className={`w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center ${step.color}`}
                      >
                        <Icon className="w-8 h-8" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{step.description}</p>
                    
                    {hasMedia && (
                      <div className="flex gap-2 justify-center mt-4">
                        {step.image && (
                          <button
                            onClick={() => {
                              setActiveStep(index)
                              setMediaType("image")
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 text-xs bg-primary/10 hover:bg-primary/20 text-primary rounded-md transition-colors"
                          >
                            <ImageIcon className="w-3 h-3" />
                            이미지
                          </button>
                        )}
                        {step.video && (
                          <button
                            onClick={() => {
                              setActiveStep(index)
                              setMediaType("video")
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 text-xs bg-primary/10 hover:bg-primary/20 text-primary rounded-md transition-colors"
                          >
                            <Play className="w-3 h-3" />
                            동영상
                          </button>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border" />
                )}
              </div>
            )
          })}
        </div>

        {/* 미디어 모달/표시 영역 */}
        {activeStep !== null && (
          <div className="max-w-4xl mx-auto mb-8">
            <Card className="border border-border overflow-hidden">
              <CardContent className="p-0">
                <div className="relative">
                  {/* 닫기 버튼 */}
                  <button
                    onClick={() => setActiveStep(null)}
                    className="absolute top-4 right-4 z-10 w-8 h-8 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-background transition-colors"
                    aria-label="닫기"
                  >
                    <span className="text-xl">×</span>
                  </button>

                  {/* 이미지/동영상 표시 */}
                  {mediaType === "image" && steps[activeStep].image ? (
                    <div className="relative w-full aspect-video bg-muted">
                      <img
                        src={steps[activeStep].image}
                        alt={steps[activeStep].title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = "none"
                        }}
                      />
                    </div>
                  ) : mediaType === "video" && steps[activeStep].video ? (
                    <div className="relative w-full aspect-video bg-muted">
                      <video
                        src={steps[activeStep].video}
                        controls
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLVideoElement
                          target.style.display = "none"
                        }}
                      >
                        브라우저가 동영상 태그를 지원하지 않습니다.
                      </video>
                    </div>
                  ) : null}

                  {/* 단계 정보 */}
                  <div className="p-6 bg-card">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center ${steps[activeStep].color}`}>
                        {(() => {
                          const Icon = steps[activeStep].icon
                          return <Icon className="w-5 h-5" />
                        })()}
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">{steps[activeStep].title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{steps[activeStep].description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-border">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4 text-center">각 제품별 생산 기간</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex justify-between items-center p-4 bg-card rounded-lg">
                  <span className="font-medium text-foreground">일자 콩나물</span>
                  <span className="text-primary font-bold">5-6일</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-card rounded-lg">
                  <span className="font-medium text-foreground">곱슬이 콩나물</span>
                  <span className="text-primary font-bold">6-7일</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-card rounded-lg">
                  <span className="font-medium text-foreground">두절 콩나물</span>
                  <span className="text-primary font-bold">5-6일</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-card rounded-lg">
                  <span className="font-medium text-foreground">숙주</span>
                  <span className="text-primary font-bold">4-5일</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
