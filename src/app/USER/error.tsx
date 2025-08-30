"use client"
import React from 'react'

type ErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

function Error({ error, reset }: ErrorProps) {
  React.useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-xl font-semibold mb-2">Something went wrong.</h2>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{error.message}</p>
      <button
        onClick={() => reset()}
        className="inline-flex items-center px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
      >
        Try again
      </button>
    </div>
  )
}

export default Error


