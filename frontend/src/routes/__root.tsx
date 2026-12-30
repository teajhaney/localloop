/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import type { RouterContext } from '../router'
import { AppShell } from '@/components/AppShell'
import { Button } from '@/components/Button'
import '../styles/app.css'

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'LocalLoop — Find what’s happening in your city' },
      {
        name: 'description',
        content:
          'Curated community gatherings, workshops, and meetups. Free to join, direct RSVP.',
      },
    ],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap',
      },
    ],
  }),
  notFoundComponent: NotFoundPage,
  component: RootComponent,
})

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg py-20 text-center">
      <p className="text-sm font-semibold text-primary">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-text-primary">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-text-secondary">
        We couldn&apos;t find the page you&apos;re looking for.
      </p>
      <div className="mt-6">
        <Link to="/">
          <Button variant="primary">Back to Browse Events</Button>
        </Link>
      </div>
    </div>
  )
}

function RootComponent() {
  return (
    <RootDocument>
      <AppShell>
        <Outlet />
      </AppShell>
      {import.meta.env.DEV ? (
        <ReactQueryDevtools buttonPosition="bottom-right" />
      ) : null}
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-text-primary antialiased selection:bg-primary-soft selection:text-primary">
        {children}
        <Scripts />
      </body>
    </html>
  )
}
