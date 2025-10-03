"use client"

import React, { createContext, useContext, ReactNode } from 'react'
import { createAppKit } from '@reown/appkit/react'
import { WagmiProvider } from 'wagmi'
import { arbitrum, mainnet, polygon, base, optimism } from '@reown/appkit/networks'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { useAccount, useDisconnect, useConnect } from 'wagmi'

// 1. Obtén tu projectId desde https://cloud.reown.com
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'YOUR_PROJECT_ID'

// 2. Crea una metadata para tu app
const metadata = {
  name: 'CryptoHub',
  description: 'Decentralized Finance Platform',
  url: 'https://cryptohub.com', // origin debe coincidir con tu dominio & subdomain
  icons: ['https://avatars.githubusercontent.com/u/179229932']
}

// 3. Configura las redes que quieres soportar
const networks = [mainnet, arbitrum, polygon, base, optimism]

// 4. Crea Wagmi Adapter
const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId,
  ssr: true
})

// 5. Crea el Query Client
const queryClient = new QueryClient()

// 6. Crea el modal de AppKit
createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId,
  metadata,
  features: {
    analytics: true, // Opcional - defaults to your Cloud configuration
  }
})

interface WalletContextType {
  account: string | null
  chainId: number | null
  isConnected: boolean
  isConnecting: boolean
  connect: () => void
  disconnect: () => Promise<void>
  error: string | null
  openModal: () => void
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

interface WalletProviderProps {
  children: ReactNode
}

// Componente interno que usa los hooks de wagmi
function WalletProviderInner({ children }: WalletProviderProps) {
  const { address, isConnected, chainId } = useAccount()
  const { disconnect } = useDisconnect()
  const { connectors, connect: wagmiConnect, isPending } = useConnect()

  const connect = () => {
    // Abre el modal de AppKit
    const modal = document.querySelector('w3m-button')
    if (modal) {
      ;(modal as HTMLElement).click()
    }
  }

  const openModal = () => {
    // Abre el modal de AppKit
    const modal = document.querySelector('w3m-button')
    if (modal) {
      ;(modal as HTMLElement).click()
    }
  }

  const handleDisconnect = async () => {
    await disconnect()
  }

  const value: WalletContextType = {
    account: address || null,
    chainId: chainId || null,
    isConnected,
    isConnecting: isPending,
    connect,
    disconnect: handleDisconnect,
    error: null,
    openModal,
  }

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
}

// Componente principal que envuelve con los providers necesarios
export function WalletProvider({ children }: WalletProviderProps) {
  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <WalletProviderInner>{children}</WalletProviderInner>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error('useWallet debe ser usado dentro de un WalletProvider')
  }
  return context
}

export function AppKitButton() {
  return <w3m-button />
}
