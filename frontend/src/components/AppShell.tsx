import { type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import {
  Bell,
  CalendarCheck,
  ChevronDown,
  Infinity as InfinityIcon,
  LogOut,
  Menu,
  PlusCircle,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { cn } from '@/lib/cn'
import { Button } from '@/components/Button'

interface AppShellProps {
  children: ReactNode
}

const navItems = [
  { label: 'Browse', to: '/' as const, active: true },
  { label: 'My RSVPs', to: null, active: false },
  { label: 'Organizer', to: null, active: false },
]

export function AppShell({ children }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const profileContainerRef = useRef<HTMLDivElement>(null)
  const profileMenuId = useId()
  const mobileNavId = useId()

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setProfileOpen(false)
        setMobileMenuOpen(false)
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        profileContainerRef.current &&
        !profileContainerRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-text-primary">
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white shadow-md"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 h-16 w-full border-b border-border bg-surface/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand & Primary Navigation */}
          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="group flex shrink-0 items-center gap-2 rounded-lg"
              aria-label="LocalLoop home"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white shadow-sm transition-transform duration-150 group-hover:scale-95">
                <InfinityIcon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="text-[19px] font-bold tracking-tight text-text-primary">
                LocalLoop
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-6">
                {navItems.map((item) => (
                  <li key={item.label}>
                    {item.to ? (
                      <Link
                        to={item.to}
                        aria-current={item.active ? 'page' : undefined}
                        className={cn(
                          'inline-flex h-16 items-center border-b-2 px-0.5 text-[13px] transition-colors',
                          item.active
                            ? 'border-primary font-semibold text-primary'
                            : 'border-transparent font-medium text-text-secondary hover:text-text-primary',
                        )}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="Coming next"
                        className="inline-flex h-16 cursor-not-allowed items-center border-b-2 border-transparent px-0.5 text-[13px] font-medium text-text-muted"
                      >
                        {item.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Right: Actions & User Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex"
              disabled
              title="Organizer event form coming next"
            >
              <PlusCircle className="h-4 w-4 text-text-secondary" aria-hidden="true" />
              Create Event
            </Button>

            <button
              type="button"
              aria-label="Notifications"
              disabled
              title="No new notifications"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-[10px] text-text-secondary transition-colors hover:bg-surface-subtle hover:text-text-primary disabled:cursor-default disabled:opacity-80"
            >
              <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
              <span
                className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary ring-2 ring-surface"
                aria-hidden="true"
              />
            </button>

            <div className="hidden h-5 w-px bg-border sm:block" aria-hidden="true" />

            {/* Profile dropdown */}
            <div ref={profileContainerRef} className="relative">
              <button
                type="button"
                aria-expanded={profileOpen}
                aria-controls={profileMenuId}
                onClick={() => setProfileOpen((open) => !open)}
                className="flex items-center gap-2 rounded-full border border-border bg-surface p-1 pr-2.5 pl-1.5 text-[13px] font-medium text-text-primary transition-colors hover:border-border-strong"
              >
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-soft text-[11px] font-semibold text-primary"
                  aria-hidden="true"
                >
                  MS
                </span>
                <span className="hidden sm:inline">Maya S.</span>
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 text-text-muted transition-transform duration-150',
                    profileOpen && 'rotate-180',
                  )}
                  aria-hidden="true"
                />
              </button>

              {profileOpen ? (
                <div
                  id={profileMenuId}
                  className="absolute right-0 mt-2 w-56 rounded-2xl border border-border bg-surface py-1.5 shadow-[var(--shadow-overlay)]"
                >
                  <div className="border-b border-border/70 px-3.5 py-2.5">
                    <p className="text-[13px] font-semibold text-text-primary">
                      Maya Sanders
                    </p>
                    <p className="text-xs text-text-muted">maya@designloop.co</p>
                  </div>
                  <div className="p-1">
                    <button
                      type="button"
                      disabled
                      className="flex w-full cursor-not-allowed items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] text-text-muted"
                    >
                      <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                      My RSVPs (coming soon)
                    </button>
                    <button
                      type="button"
                      disabled
                      className="flex w-full cursor-not-allowed items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] text-text-muted"
                    >
                      <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                      Account Settings
                    </button>
                  </div>
                  <div className="border-t border-border/70 p-1">
                    <button
                      type="button"
                      disabled
                      className="flex w-full cursor-not-allowed items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] text-destructive/70"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileNavId}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-border text-text-secondary hover:bg-surface-subtle hover:text-text-primary md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen ? (
          <nav
            id={mobileNavId}
            aria-label="Mobile"
            className="border-b border-border bg-surface px-4 py-3 shadow-md md:hidden"
          >
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.label}>
                  {item.to ? (
                    <Link
                      to={item.to}
                      aria-current={item.active ? 'page' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'block rounded-[10px] px-3 py-2 text-sm',
                        item.active
                          ? 'bg-primary-soft font-semibold text-primary'
                          : 'font-medium text-text-secondary hover:bg-surface-subtle',
                      )}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="block w-full cursor-not-allowed rounded-[10px] px-3 py-2 text-left text-sm font-medium text-text-muted"
                    >
                      {item.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-border/70 pt-3">
              <Button variant="outline" size="md" className="w-full" disabled>
                <PlusCircle className="h-4 w-4 text-text-secondary" aria-hidden="true" />
                Create Event
              </Button>
            </div>
          </nav>
        ) : null}
      </header>

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>

      <footer className="mt-auto border-t border-border bg-surface">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
          <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-3 sm:text-left">
            <span className="text-[15px] font-bold tracking-tight text-text-primary">
              LocalLoop
            </span>
            <span className="hidden text-border-strong sm:inline" aria-hidden="true">
              •
            </span>
            <p className="text-[13px] text-text-secondary">
              © 2026 LocalLoop. Free RSVPs, zero clutter.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-text-secondary">
            <span className="cursor-default">About</span>
            <span className="cursor-default">Community Guidelines</span>
            <span className="cursor-default">Safety &amp; Trust</span>
            <span className="cursor-default">Privacy</span>
            <span className="cursor-default">Terms</span>
          </nav>
        </div>
      </footer>
    </div>
  )
}
