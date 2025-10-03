"use client"

import { Button } from "@/components/ui/button"
import { Wallet, LogOut, Loader2 } from "lucide-react"
import { useWallet } from "@/contexts/WalletContext"
import { useToast } from "@/hooks/use-toast"

export function Header() {
  const { account, isConnected, isConnecting, connect, disconnect, error } = useWallet()
  const { toast } = useToast()

  const handleConnect = async () => {
    try {
      await connect()
      if (!error) {
        toast({
          title: "Wallet conectada",
          description: "Tu wallet se ha conectado correctamente",
        })
      }
    } catch (err) {
      toast({
        title: "Error",
        description: error || "No se pudo conectar la wallet",
        variant: "destructive",
      })
    }
  }

  const handleDisconnect = async () => {
    try {
      await disconnect()
      toast({
        title: "Wallet desconectada",
        description: "Tu wallet se ha desconectado correctamente",
      })
    } catch (err) {
      toast({
        title: "Error",
        description: "No se pudo desconectar la wallet",
        variant: "destructive",
      })
    }
  }

  const formatAddress = (address: string) => {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="font-mono text-xl font-bold">CryptoHub</div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
              <a href="#docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Docs
              </a>
            </nav>
          </div>
          
          {isConnected && account ? (
            <div className="flex items-center gap-2">
              <div className="hidden sm:block text-sm text-muted-foreground">
                {formatAddress(account)}
              </div>
              <Button onClick={handleDisconnect} variant="outline" className="gap-2">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Disconnect</span>
              </Button>
            </div>
          ) : (
            <Button 
              onClick={handleConnect} 
              disabled={isConnecting}
              className="gap-2"
            >
              {isConnecting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <Wallet className="h-4 w-4" />
                  Connect Wallet
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
