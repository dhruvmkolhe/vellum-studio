import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

const modules = import.meta.glob<{ default: ComponentType }>('../demos/*.tsx')

const cache = new Map<string, LazyExoticComponent<ComponentType>>()

function Missing() {
  return null
}

export function demoFor(slug: string): LazyExoticComponent<ComponentType> {
  const hit = cache.get(slug)
  if (hit) return hit
  const loader = modules[`../demos/${slug}.tsx`]
  const comp = lazy(loader ?? (async () => ({ default: Missing })))
  cache.set(slug, comp)
  return comp
}

export const demoSlugs = Object.keys(modules).map((k) => k.replace('../demos/', '').replace('.tsx', ''))
