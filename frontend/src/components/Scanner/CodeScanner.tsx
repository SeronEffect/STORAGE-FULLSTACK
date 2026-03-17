import { useEffect, useRef } from "react"
import { Html5Qrcode } from "html5-qrcode"

type CodeScannerProps = {
  onDetected: (code: string) => void
}

export default function CodeScanner({ onDetected }: CodeScannerProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const startedRef = useRef(false)
  const elementId = "qr-reader"

  useEffect(() => {
    const scanner = new Html5Qrcode(elementId)
    scannerRef.current = scanner

    async function startScanner() {
      try {
        await scanner.start(
          { facingMode: "environment" },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
          },
          (decodedText) => {
            if (!startedRef.current) return
            onDetected(decodedText)
          },
          () => {}
        )
        startedRef.current = true
      } catch (error) {
        console.error("Scanner konnte nicht gestartet werden:", error)
      }
    }

    startScanner()

    return () => {
      startedRef.current = false
      if (scannerRef.current?.isScanning) {
        scannerRef.current.stop().catch((error) => {
          console.error("Scanner konnte nicht gestoppt werden:", error)
        })
      }
    }
  }, [onDetected])

  return <div id={elementId} className="w-full max-w-md overflow-hidden rounded-xl" />
}