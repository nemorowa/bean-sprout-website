import { Card, CardContent } from "@/components/ui/card"
import { Leaf } from "lucide-react"

const products = [
  {
    name: "일자 콩나물",
    description: "가늘고 길며 아삭한 식감이 특징인 대표 콩나물입니다.",
    image: "/long-straight-bean-sprouts.jpg",
    period: "5-6일",
  },
  {
    name: "곱슬이 콩나물",
    description: "머리가 크고 줄기가 통통한 프리미엄 콩나물입니다.",
    image: "/thick-premium-bean-sprouts.jpg",
    period: "6-7일",
  },
  {
    name: "두절 콩나물",
    description: "머리를 제거하여 요리하기 편리한 콩나물입니다.",
    image: "/trimmed-bean-sprouts.jpg",
    period: "5-6일",
  },
  {
    name: "숙주",
    description: "부드럽고 고소한 맛이 일품인 녹두 숙주나물입니다.",
    image: "/mung-bean-sprouts.jpg",
    period: "4-5일",
  },
]

export function Products() {
  return (
    <section id="products" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Leaf className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Our Products</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">신선한 콩나물 제품</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            각각의 특성에 맞춰 최적의 환경에서 재배된 4종의 프리미엄 콩나물을 만나보세요
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.name} className="overflow-hidden hover:shadow-lg transition-shadow border border-border">
              <div className="relative h-64 overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                  {product.period}
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{product.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
