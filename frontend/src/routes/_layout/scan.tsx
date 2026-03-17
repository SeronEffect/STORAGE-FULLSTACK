import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import CodeScanner from "@/components/Scanner/CodeScanner"

export const Route = createFileRoute("/_layout/scan")({
  component: ScanPage,
})

function ScanPage() {
  const [code, setCode] = useState("")

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Scan</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Scanne einen QR-Code oder Barcode.
        </p>
      </div>

      <CodeScanner onDetected={setCode} />

      <div className="rounded-xl border p-4">
        <div className="text-sm text-muted-foreground">Erkannter Code</div>
        <div className="mt-2 break-all font-mono text-sm">
          {code || "Noch kein Code erkannt"}
        </div>
      </div>
    </div>
  )
}