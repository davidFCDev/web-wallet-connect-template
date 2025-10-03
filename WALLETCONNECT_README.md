# Integración de WalletConnect v2 (Reown AppKit)

## ✅ Configuración Completada

Se ha migrado completamente a **Reown AppKit** (WalletConnect v2), solucionando los errores de WebSocket de la versión v1 deprecada.

### Librerías Instaladas

- ✅ `@reown/appkit@1.8.8` - SDK principal de Reown AppKit
- ✅ `@reown/appkit-adapter-wagmi@1.8.8` - Adaptador para Wagmi
- ✅ `wagmi@2.17.5` - Librería de React Hooks para Ethereum
- ✅ `viem@2.37.12` - Cliente TypeScript para Ethereum
- ✅ `@tanstack/react-query` - Gestión de estado asíncrono

## 📁 Archivos Creados/Modificados

### Archivos Principales:
1. **`contexts/WalletContext.tsx`** - Contexto de WalletConnect v2 con:
   - Configuración de Reown AppKit
   - Soporte para múltiples redes (Ethereum, Arbitrum, Polygon, Base, Optimism)
   - Hooks de Wagmi para gestión de wallet
   - UI nativa incluida

2. **`components/header.tsx`** - Header con botón de conexión que incluye:
   - Botón nativo `<w3m-button />` de AppKit
   - Visualización de dirección conectada
   - Funcionalidad de desconexión

3. **`.env.local`** - Variables de entorno
4. **`SOLUCION_WEBSOCKET_ERROR.md`** - Documentación del problema y solución

## 🚀 Configuración Necesaria

### 1. Obtener un Project ID de Reown

Para usar WalletConnect v2, **DEBES** obtener tu propio Project ID:

1. Ve a [Reown Cloud](https://cloud.reown.com/)
2. Crea una cuenta gratuita
3. Crea un nuevo proyecto
4. Copia el Project ID generado
5. Actualiza el archivo `.env.local`:

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=tu-project-id-aqui
```

**⚠️ IMPORTANTE**: Sin un Project ID válido, la conexión no funcionará.

## 🎯 Funcionalidades Implementadas

### UI Moderna Incluida
- ✅ Modal de conexión profesional y responsive
- ✅ Lista de 300+ wallets automáticamente
- ✅ QR code para wallets móviles
- ✅ Selector de redes blockchain
- ✅ Gestión de cuenta
- ✅ Tema oscuro/claro automático

### Gestión de Wallet
- ✅ Conexión a wallets crypto mediante WalletConnect v2
- ✅ Desconexión de wallet
- ✅ Visualización de dirección conectada
- ✅ Detección de red blockchain
- ✅ Persistencia de sesión automática
- ✅ Reconnexión automática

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
