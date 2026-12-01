import { ScanLine, UtensilsCrossed } from 'lucide-react'
import { cn } from '../../lib/utils'
import { QRCode } from './QRCode'

export type ScanStage = 'idle' | 'scanning' | 'menu'

interface TableCardProps {
  url: string
  stage: ScanStage
  className?: string
}

/** Display de mesa de "Casa Aurora" con el código QR real. */
export function TableCard({ url, stage, className }: TableCardProps) {
  const scanning = stage === 'scanning'
  return (
    <div className={cn('relative mx-auto w-full max-w-[250px] [perspective:1200px]', className)}>
      <span className="absolute -bottom-4 left-1/2 h-6 w-[88%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-lg" aria-hidden />
      <div
        className="relative rounded-[24px] bg-[#FBF6EE] p-5 text-center text-[#1F1A17] shadow-[0_30px_50px_-20px_rgb(0_0_0/0.8)] transition-transform duration-700 ease-out"
        style={{ transform: scanning ? 'rotateX(0deg) scale(1.04)' : 'rotateX(8deg)' }}
      >
        <p className="flex items-center justify-center gap-2 text-base font-medium" style={{ fontFamily: '"Fraunces", Georgia, serif' }}>
          <span className="grid size-6 place-items-center rounded-full bg-[#C2562F] text-white">
            <UtensilsCrossed className="size-3" aria-hidden />
          </span>
          Casa Aurora
        </p>
        <p className="mt-0.5 text-[10px] tracking-[0.2em] text-[#1F1A17]/50 uppercase">Mesa 12</p>

        <div className={cn('relative mx-auto mt-4 w-[82%] overflow-hidden rounded-2xl bg-white p-2 ring-1 ring-black/5', scanning && 'qr-glow')}>
          <QRCode value={url} className="block w-full" title="Código QR de la carta digital de Casa Aurora" />
          {['top-1 left-1 border-t-2 border-l-2 rounded-tl-lg', 'top-1 right-1 border-t-2 border-r-2 rounded-tr-lg', 'bottom-1 left-1 border-b-2 border-l-2 rounded-bl-lg', 'bottom-1 right-1 border-b-2 border-r-2 rounded-br-lg'].map((c) => (
            <span key={c} className={cn('absolute size-5 border-[#2196FF] transition-opacity duration-300', c, scanning ? 'opacity-100' : 'opacity-0')} aria-hidden />
          ))}
          {scanning && <span className="scan-line pointer-events-none absolute inset-x-2 h-0.5 rounded-full bg-[#2196FF] shadow-[0_0_12px_3px_rgb(33_150_255/0.7)]" aria-hidden />}
        </div>

        <p className="mt-4 text-[14px] leading-snug font-semibold">Escanea para consultar nuestra carta</p>
        <p className="mt-1 text-[10px] text-[#1F1A17]/50">Sin descargar aplicaciones</p>

        <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#0B0B10] px-3 py-1 text-[10px] font-bold tracking-[0.12em] whitespace-nowrap text-white uppercase shadow-lg">
          <span className="relative flex size-1.5">
            <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-[#2196FF]" />
            <span className="relative inline-flex size-1.5 rounded-full bg-[#2196FF]" />
          </span>
          <ScanLine className="size-3" aria-hidden /> Interactivo
        </span>
      </div>
    </div>
  )
}
