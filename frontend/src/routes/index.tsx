import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: IndexPlaceholder,
})

function IndexPlaceholder() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight text-text-primary">
        LocalLoop
      </h1>
      <p className="mt-2 text-sm text-text-secondary">
        Frontend scaffold is ready. No screens have been built yet.
      </p>
    </main>
  )
}
