import { useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'

type PageTransitionProps = {
  children: ReactNode
}

/**
 * Wraps page content and re-runs a subtle fade-up animation
 * whenever the URL pathname changes. The `key` prop forces React
 * to remount the inner node so the CSS animation re-triggers.
 *
 * IMPORTANT: because the subtree is remounted on every route change,
 * any component state inside a page (e.g. the catalog filter,
 * uncontrolled inputs) is reset when navigating away and back. This
 * is intentional for this app — pages are small and have no expensive
 * setup — but if pages grow heavier, consider replacing the remount
 * with a class toggle keyed off `location.pathname`.
 */
export default function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation()
  return (
    <div key={location.pathname} className="animate-fade-up">
      {children}
    </div>
  )
}
