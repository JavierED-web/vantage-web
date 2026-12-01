import { Check, Globe, ScanLine, Zap } from 'lucide-react'
import { cn, img } from '../../lib/utils'
import { QRCode } from './QRCode'
import { restaurant } from './menuData'

export type ScanPhase = 0 | 1 | 2

interface CameraViewProps {
  url: string
  active: boolean
  phase: ScanPhase
}

/** Pantalla de cámara del teléfono: enfoque, detección del QR y enlace sugerido. */
export function CameraView({ url, active, phase }: CameraViewProps) {
  const detected = active && phase >= 1
  return (
    <div className={cn('absolute inset-0 overflow-hidden bg-black', active && phase === 2 && 'zoom-through')}>
      {/* "Imagen" de la cámara: el restaurante desenfocado */}
      <img
        src={img('1517248135467-4c7edcad34c4', 400, 820)}
        alt=""
        className={cn('absolute inset-0 size-full object-cover transition-all duration-1000', active ? 'scale-110 opacity-50 blur-[6px]' : 'opacity-40 blur-[3px]')}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

      {/* Display de mesa visto por la cámara */}
      <div
        className={cn(
          'absolute top-1/2 left-1/2 w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-[#FBF6EE] p-3 shadow-2xl transition-all duration-1000 ease-out',
          active ? 'scale-100 blur-none' : 'scale-90 blur-[2.5px]',
        )}
      >
        <QRCode value={url} className="block w-full rounded-md" title="Vista de cámara del código QR" />
      </div>

      {/* Marco de enfoque */}
      <div
        className={cn(
          'absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-out',
          active ? 'w-[58%]' : 'w-[72%]',
        )}
        aria-hidden
      >
        {['top-0 left-0 border-t-[3px] border-l-[3px] rounded-tl-2xl', 'top-0 right-0 border-t-[3px] border-r-[3px] rounded-tr-2xl', 'bottom-0 left-0 border-b-[3px] border-l-[3px] rounded-bl-2xl', 'bottom-0 right-0 border-b-[3px] border-r-[3px] rounded-br-2xl'].map((c) => (
          <span key={c} className={cn('absolute size-7 transition-colors duration-300', c, detected ? 'border-[#FFD60A]' : 'border-white')} />
        ))}
        {active && phase === 0 && <span className="scan-line absolute inset-x-1 h-0.5 rounded-full bg-[#2196FF] shadow-[0_0_14px_4px_rgb(33_150_255/0.75)]" />}
        {detected && (
          <span className="pill-in absolute -top-3 -right-3 grid size-7 place-items-center rounded-full bg-[#FFD60A] text-black">
            <Check className="size-4" strokeWidth={3} />
          </span>
        )}
      </div>

      {/* Indicaciones */}
      <div className="absolute inset-x-0 top-14 flex justify-center">
        <span className="flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur">
          <ScanLine className="size-3.5" aria-hidden /> {active ? 'Código QR' : 'Apunta la cámara al código'}
        </span>
      </div>

      {/* Enlace sugerido por la cámara (como en iOS / Android) */}
      {detected && (
        <div className="pill-in absolute inset-x-5 bottom-28 flex items-center gap-2 rounded-2xl bg-[#FFD60A] px-3 py-2.5 text-black shadow-xl">
          <Globe className="size-4 shrink-0" aria-hidden />
          <span className="min-w-0 text-[11px] leading-tight">
            <span className="block font-bold">Abrir “{restaurant.domain}”</span>
            <span className="block opacity-70">en el navegador</span>
          </span>
        </div>
      )}

      {/* Controles de cámara */}
      <div className="absolute inset-x-0 bottom-6 flex items-center justify-around px-8" aria-hidden>
        <span className="grid size-9 place-items-center rounded-full bg-white/15 text-white"><Zap className="size-4" /></span>
        <span className="grid size-16 place-items-center rounded-full border-4 border-white/90">
          <span className="size-12 rounded-full bg-white" />
        </span>
        <span className="size-9 rounded-xl bg-white/20" />
      </div>
    </div>
  )
}
