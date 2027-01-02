import { Component, Suspense, lazy, type ReactNode } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))
interface SplineSceneProps { scene: string; className?: string }

// A cena vem de um servidor externo. Se ela falhar (rede bloqueada, sem WebGL), só este painel muda: o login continua na tela.
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (!this.state.failed) return this.props.children
    return <div data-scene-fallback aria-hidden="true" className="grid h-full w-full place-items-center"><span className="size-56 rounded-full border border-cyan-300/20 bg-gradient-to-br from-blue-300/20 to-cyan-200/5" /></div>
  }
}

export function SplineScene({ scene, className }: SplineSceneProps) { return <SceneBoundary><Suspense fallback={<div className="grid h-full w-full place-items-center"><span className="loader" /></div>}><Spline scene={scene} className={className} /></Suspense></SceneBoundary> }
