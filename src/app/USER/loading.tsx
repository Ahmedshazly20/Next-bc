import React from 'react'

function Loading() {
  const skeletons = Array.from({ length: 8 })
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="h-6 w-24 bg-gray-200 dark:bg-gray-700 rounded mb-4 animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skeletons.map((_, idx) => (
          <div key={idx} className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-slate-800 shadow-sm">
            <div className="h-5 w-40 bg-gray-200 dark:bg-gray-700 rounded mb-2 animate-pulse" />
            <div className="h-4 w-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Loading


