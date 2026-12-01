import { useMemo } from 'react'
import qrcode from 'qrcode-generator'

interface QRCodeProps {
  value: string
  className?: string
  /** Color de los módulos. Se mantiene oscuro para que sea escaneable. */
  color?: string
  title?: string
}

/** Código QR real (SVG nítido a cualquier tamaño), generado en el navegador. */
export function QRCode({ value, className, color = '#0B0B10', title = 'Código QR' }: QRCodeProps) {
  const { path, size } = useMemo(() => {
    const qr = qrcode(0, 'M')
    qr.addData(value)
    qr.make()
    const count = qr.getModuleCount()
    let d = ''
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`
      }
    }
    return { path: d, size: count }
  }, [value])

  return (
    <svg viewBox={`-2 -2 ${size + 4} ${size + 4}`} className={className} role="img" aria-label={title} shapeRendering="crispEdges">
      <rect x="-2" y="-2" width={size + 4} height={size + 4} fill="#fff" />
      <path d={path} fill={color} />
    </svg>
  )
}
