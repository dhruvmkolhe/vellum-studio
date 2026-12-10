import { useCallback, useMemo, useState, type ReactNode } from 'react'
import ProjectInquiry from '../components/ProjectInquiry'
import { InquiryContext, type InquiryPrefill } from './inquiryContext'

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ open: boolean; prefill: InquiryPrefill; key: number }>({
    open: false,
    prefill: {},
    key: 0,
  })
  const open = useCallback(
    (prefill: InquiryPrefill = {}) => setState((s) => ({ open: true, prefill, key: s.key + 1 })),
    [],
  )
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), [])
  const value = useMemo(() => ({ isOpen: state.open, open, close }), [state.open, open, close])

  return (
    <InquiryContext.Provider value={value}>
      {children}
      {state.open && <ProjectInquiry key={state.key} prefill={state.prefill} onClose={close} />}
    </InquiryContext.Provider>
  )
}
