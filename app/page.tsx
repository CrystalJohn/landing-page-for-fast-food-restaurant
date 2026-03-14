import { Header } from '@/components/sections/header'
import { Hero } from '@/components/sections/hero'
import { Ingredients } from '@/components/sections/ingredients'
import { Menu } from '@/components/sections/menu'
import { Testimonial } from '@/components/sections/testimonial'
import { Footer } from '@/components/sections/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Ingredients />
      <Menu />
      <Testimonial />
      <Footer />
    </main>
  )
}
