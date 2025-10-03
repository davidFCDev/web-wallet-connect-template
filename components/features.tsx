import { Card } from "@/components/ui/card"
import { Shield, Zap, Lock, TrendingUp } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Shield,
      title: "Secure Transactions",
      description: "Bank-level security with multi-signature wallets and advanced encryption protocols.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Execute trades in milliseconds with our optimized blockchain infrastructure.",
    },
    {
      icon: Lock,
      title: "Non-Custodial",
      description: "You maintain full control of your assets. Your keys, your crypto.",
    },
    {
      icon: TrendingUp,
      title: "Advanced Analytics",
      description: "Real-time market data and portfolio insights to make informed decisions.",
    },
  ]

  return (
    <section id="features" className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Built for Web3</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Everything you need to navigate the decentralized economy with confidence
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-8 hover:border-accent/50 transition-colors">
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
