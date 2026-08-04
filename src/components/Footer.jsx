import React, { useState } from 'react'
import AICapabilitiesModal from './AICapabilitiesModal.jsx'

export default function Footer() {
  const [open, setOpen] = useState(false)

  return (
    <footer className="px-4 py-6 mt-4 border-t border-gray-100 flex flex-col items-center gap-2">
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-blinkit-text transition-colors active:scale-95"
      >
        <span>ℹ️</span> Where is AI used here?
      </button>
      <p className="text-[10px] text-gray-300 text-center">
        Blinkit Smart Discovery — internal prototype. Not affiliated with Blinkit.
      </p>
      {open && <AICapabilitiesModal onClose={() => setOpen(false)} />}
    </footer>
  )
}
