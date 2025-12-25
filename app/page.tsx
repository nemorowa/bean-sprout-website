import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Products } from "@/components/products"
import { Process } from "@/components/process"
import { Delivery } from "@/components/delivery"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Products />
      <Process />
      <Delivery />
      <Contact />
      <Footer />
    </main>
  )
}
