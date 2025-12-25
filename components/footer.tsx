export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-background rounded-sm flex items-center justify-center">
                <span className="text-foreground font-bold">네</span>
              </div>
              <h3 className="text-xl font-bold">주식회사 네모</h3>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              신선한 콩나물을 정성스럽게 생산하여 건강한 식탁을 만듭니다.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">제품안내</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>일자 콩나물</li>
              <li>곱슬이 콩나물</li>
              <li>두절 콩나물</li>
              <li>숙주</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">회사정보</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>상호: 주식회사 네모</li>
              <li>생산공장: 인천대공원 동문 주차장 입구</li>
              <li>배송: 당일 주문 당일 배송</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-background/20 text-center text-sm opacity-60">
          <p>&copy; 2025 주식회사 네모. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
