import React from 'react'
import { aiCapabilities } from '../data/mockData.js'

export default function AICapabilitiesModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center animate-fade-in"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-[420px] rounded-t-2xl sm:rounded-2xl max-h-[80vh] overflow-y-auto animate-slide-up"
      >
        <div className="sticky top-0 bg-white px-5 pt-5 pb-3 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-extrabold text-lg">🤖 Where AI is used</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center active:scale-90 transition-transform"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <div className="px-5 py-4 flex flex-col gap-4">
          <p className="text-xs text-gray-500">
            This prototype demonstrates four AI-powered capabilities. All copy is
            pre-written mock data — no live AI model is called in this demo.
          </p>
          {aiCapabilities.map((cap, i) => (
            <div key={cap.title} className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-blinkit-yellow flex items-center justify-center font-bold text-xs flex-shrink-0">
                {i + 1}
              </div>
              <div>
                <p className="font-semibold text-sm text-blinkit-text">{cap.title}</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{cap.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
