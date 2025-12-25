import { Card, CardContent } from "@/components/ui/card"
import { Clock, Truck, CheckCircle2 } from "lucide-react"

export function Delivery() {
  return (
    <section id="delivery" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">당일 배송 시스템</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto text-pretty leading-relaxed">
            주문부터 배송까지 모든 과정이 당일에 이루어져 최상의 신선도를 보장합니다
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          <Card className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-3">당일 주문</h3>
              <p className="text-sm opacity-90 leading-relaxed">오전 주문 접수</p>
            </CardContent>
          </Card>

          <Card className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-3">당일 채취</h3>
              <p className="text-sm opacity-90 leading-relaxed">주문 즉시 신선한 채취</p>
            </CardContent>
          </Card>

          <Card className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-3">당일 배송</h3>
              <p className="text-sm opacity-90 leading-relaxed">신속한 당일 배송</p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-8 border border-primary-foreground/20">
          <h3 className="text-2xl font-bold mb-6 text-center">신선도 보장 약속</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium mb-1">최적의 온도 관리</p>
                <p className="text-sm opacity-90">채취부터 배송까지 냉장 상태 유지</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium mb-1">위생적인 포장</p>
                <p className="text-sm opacity-90">식품 안전 기준을 준수한 포장 프로세스</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium mb-1">신속한 배송</p>
                <p className="text-sm opacity-90">전문 배송 시스템으로 빠르고 안전하게</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
