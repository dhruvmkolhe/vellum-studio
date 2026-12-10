import { createContext, useContext } from 'react'

export interface InquiryPrefill {
  style?: string
  industry?: string
  combination?: string[]
}

export interface InquiryCtx {
  isOpen: boolean
  open: (prefill?: InquiryPrefill) => void
  close: () => void
}

export const InquiryContext = createContext<InquiryCtx | null>(null)

export function useInquiry() {
  const ctx = useContext(InquiryContext)
  if (!ctx) throw new Error('useInquiry must be used inside InquiryProvider')
  return ctx
}
