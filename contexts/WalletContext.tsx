"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import WalletConnectClient from '@walletconnect/client'
import { Core } from '@walletconnect/core'

interface WalletContextType {
  account: string | null
  chainId: number | null
  isConnected: boolean
  isConnecting: boolean
  connector: WalletConnectClient | null
  connect: () => Promise<void>
  disconnect: () => Promise<void>
  error: string | null
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

interface WalletProviderProps {
  children: ReactNode
}

export function WalletProvider({ children }: WalletProviderProps) {
  const [account, setAccount] = useState<string | null>(null)
  const [chainId, setChainId] = useState<number | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [connector, setConnector] = useState<WalletConnectClient | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Inicializar WalletConnect al montar el componente
    const initWalletConnect = async () => {
      try {
        const core = new Core({
          projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'demo-project-id',
        })

        const walletConnectClient = new WalletConnectClient({
          bridge: 'https://bridge.walletconnect.org',
          qrcodeModal: undefined,
        })

        setConnector(walletConnectClient)

        // Verificar si ya existe una sesión activa
        if (walletConnectClient.connected) {
          setAccount(walletConnectClient.accounts[0])
          setChainId(walletConnectClient.chainId)
          setIsConnected(true)
        }

        // Suscribirse a eventos de conexión
        walletConnectClient.on('connect', (error, payload) => {
          if (error) {
            setError(error.message)
            setIsConnecting(false)
            return
          }

          const { accounts, chainId: connectedChainId } = payload.params[0]
          setAccount(accounts[0])
          setChainId(connectedChainId)
          setIsConnected(true)
          setIsConnecting(false)
          setError(null)
        })

        walletConnectClient.on('session_update', (error, payload) => {
          if (error) {
            setError(error.message)
            return
          }

          const { accounts, chainId: updatedChainId } = payload.params[0]
          setAccount(accounts[0])
          setChainId(updatedChainId)
        })

        walletConnectClient.on('disconnect', (error) => {
          if (error) {
            setError(error.message)
          }
          setAccount(null)
          setChainId(null)
          setIsConnected(false)
          setIsConnecting(false)
        })
      } catch (err) {
        console.error('Error initializing WalletConnect:', err)
        setError('Error al inicializar WalletConnect')
      }
    }

    initWalletConnect()

    return () => {
      // Cleanup al desmontar
      if (connector && connector.connected) {
        connector.killSession().catch(console.error)
      }
    }
  }, [])

  const connect = async () => {
    if (!connector) {
      setError('WalletConnect no está inicializado')
      return
    }

    try {
      setIsConnecting(true)
      setError(null)

      // Si ya está conectado, no hacer nada
      if (connector.connected) {
        setIsConnecting(false)
        return
      }

      // Crear nueva sesión
      await connector.createSession()
    } catch (err) {
      console.error('Error connecting wallet:', err)
      setError(err instanceof Error ? err.message : 'Error al conectar la wallet')
      setIsConnecting(false)
    }
  }

  const disconnect = async () => {
    if (!connector) {
      return
    }

    try {
      setError(null)
      await connector.killSession()
      setAccount(null)
      setChainId(null)
      setIsConnected(false)
    } catch (err) {
      console.error('Error disconnecting wallet:', err)
      setError(err instanceof Error ? err.message : 'Error al desconectar la wallet')
    }
  }

  const value: WalletContextType = {
    account,
    chainId,
    isConnected,
    isConnecting,
    connector,
    connect,
    disconnect,
    error,
  }

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error('useWallet debe ser usado dentro de un WalletProvider')
  }
  return context
}
