import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center gap-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-muted/50 text-sm">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-muted-foreground">Decentralized Finance Platform</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance max-w-4xl">
            The Future of Digital Assets
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl text-pretty leading-relaxed">
            Securely manage, trade, and grow your crypto portfolio with our cutting-edge Web3 platform. Built for the
            next generation of digital finance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button size="lg" className="gap-2 text-base">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="text-base bg-transparent">
              Explore Features
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
