"use client"; // Error components must be Client Components

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4 py-20 bg-gray-50/50">
      <h2 className="text-3xl font-bold text-secondary mb-4">Something went wrong!</h2>
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        We apologize for the inconvenience. An unexpected error occurred while loading this page.
      </p>
      <button
        onClick={() => reset()}
        className="bg-primary text-white px-8 py-3 rounded-md font-bold hover:bg-highlight transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
