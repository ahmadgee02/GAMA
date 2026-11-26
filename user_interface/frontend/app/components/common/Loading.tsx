"use client";
import { FC } from 'react'

interface LoadingProps {
    loading: boolean;
}

/** Skeleton in the shape of what is coming: a page header and a few table rows. */
const Loading: FC<LoadingProps> = () => {
    return (
        <div role="status" aria-live="polite" data-testid="loader" className="w-full">
            <span className="sr-only">Loading</span>
            <div className="skeleton h-7 w-48" />
            <div className="skeleton mt-3 h-4 w-80 max-w-full" />
            <div className="panel mt-8 overflow-hidden">
                {[0, 1, 2, 3, 4].map((row) => (
                    <div key={row} className="flex items-center gap-4 border-b border-line px-4 py-4 last:border-b-0">
                        <div className="skeleton h-4 w-1/5" />
                        <div className="skeleton h-4 flex-1" />
                        <div className="skeleton h-4 w-16" />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Loading;
