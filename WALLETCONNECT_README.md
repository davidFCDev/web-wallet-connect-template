# Integración de WalletConnect

## Configuración Completada

Se han instalado y configurado las siguientes librerías para la conexión de wallets de crypto:

- `@reown/walletkit@1.1.2`
- `@walletconnect/client@1.8.0`
- `@walletconnect/core@2.17.0`

## Archivos Creados/Modificados

### Nuevos archivos:
1. **`contexts/WalletContext.tsx`** - Contexto de React para manejar el estado de la wallet
2. **`.env.local`** - Variables de entorno para el Project ID de WalletConnect

### Archivos modificados:
1. **`components/header.tsx`** - Botón de "Connect Wallet" con funcionalidad completa
2. **`app/layout.tsx`** - Configuración del WalletProvider y Toaster

## Configuración Necesaria

### 1. Obtener un Project ID de WalletConnect

Para usar WalletConnect en producción, necesitas obtener tu propio Project ID:

1. Ve a [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Crea una cuenta o inicia sesión
3. Crea un nuevo proyecto
4. Copia el Project ID generado
5. Actualiza el archivo `.env.local`:

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=tu-project-id-aqui
```

## Funcionalidades Implementadas

### Componente Header
El botón "Connect Wallet" ahora incluye:

- ✅ Conexión a wallets crypto mediante WalletConnect
- ✅ Muestra la dirección de la wallet conectada (formato abreviado)
- ✅ Botón de desconexión cuando la wallet está conectada
- ✅ Estados de carga durante la conexión
- ✅ Notificaciones toast para éxito y errores
- ✅ Manejo de errores

### Hook useWallet
El hook personalizado proporciona:

```typescript
const {
  account,       // Dirección de la wallet conectada
  chainId,       // ID de la red blockchain
  isConnected,   // Estado de conexión
  isConnecting,  // Estado de carga
  connector,     // Instancia del conector WalletConnect
  connect,       // Función para conectar
  disconnect,    // Función para desconectar
  error,         // Mensajes de error
} = useWallet()
```

## Uso en Otros Componentes

Puedes usar el hook `useWallet` en cualquier componente de tu aplicación:

```tsx
"use client"

import { useWallet } from "@/contexts/WalletContext"

export function MiComponente() {
  const { account, isConnected, connect } = useWallet()

  if (!isConnected) {
    return <button onClick={connect}>Conectar Wallet</button>
  }

  return <div>Wallet conectada: {account}</div>
}
```

## Wallets Soportadas

WalletConnect soporta más de 300 wallets, incluyendo:

- MetaMask
- Trust Wallet
- Rainbow
- Coinbase Wallet
- Ledger Live
- Y muchas más...

## Notas Importantes

⚠️ **Nota sobre versiones**: Algunas de las librerías instaladas están deprecadas (v1 de WalletConnect). Se recomienda migrar a v2 en el futuro para mayor estabilidad y características.

⚠️ **Seguridad**: Nunca compartas tu Project ID de WalletConnect públicamente ni lo incluyas en repositorios públicos sin las precauciones necesarias.

## Ejecución del Proyecto

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## Próximos Pasos Sugeridos

1. Obtener un Project ID real de WalletConnect
2. Implementar funcionalidades adicionales como:
   - Cambio de red (chain switching)
   - Firma de transacciones
   - Lectura de balance de tokens
   - Interacción con smart contracts
3. Añadir manejo de múltiples redes (Ethereum, Polygon, BSC, etc.)
4. Implementar persistencia de sesión con localStorage
