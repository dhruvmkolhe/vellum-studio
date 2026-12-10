import { Component, type ReactNode } from 'react'

export default class ErrorBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null }
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  componentDidCatch(error: Error) {
    console.error('[DesignPlayground]', error)
  }
  render() {
    if (this.state.error) {
      return (
        this.props.fallback ?? (
          <div role="alert" className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-10 text-center">
            <p className="text-lg">This demonstration failed to load.</p>
            <button className="rounded-full border px-5 py-2" onClick={() => location.reload()}>Reload</button>
          </div>
        )
      )
    }
    return this.props.children
  }
}
