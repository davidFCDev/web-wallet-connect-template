"use client"

import { useWallet } from "@/contexts/WalletContext"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle } from "lucide-react"

export function WalletInfo() {
  const { account, chainId, isConnected, error } = useWallet()

  if (!isConnected) {
    return null
  }

  const getChainName = (id: number | null) => {
    if (!id) return "Unknown"
    const chains: Record<number, string> = {
      1: "Ethereum Mainnet",
      5: "Goerli Testnet",
      137: "Polygon Mainnet",
      80001: "Mumbai Testnet",
      56: "BSC Mainnet",
      97: "BSC Testnet",
    }
    return chains[id] || `Chain ID: ${id}`
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Wallet Connected</CardTitle>
          <Badge variant="default" className="gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Connected
          </Badge>
        </div>
        <CardDescription>Your wallet information</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Address</p>
          <p className="font-mono text-sm break-all">{account}</p>
        </div>
        
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Network</p>
          <p className="text-sm">{getChainName(chainId)}</p>
        </div>

        {error && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 text-destructive">
            <XCircle className="h-4 w-4 mt-0.5" />
            <p className="text-sm">{error}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
