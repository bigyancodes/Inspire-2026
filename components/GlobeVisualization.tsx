'use client';

import { useState, useEffect } from 'react';

export default function GlobeVisualization() {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div className="relative h-full w-full overflow-hidden">
            {/* Video Container with Masking for Edge Blending */}
            <div
                className={`relative h-full w-full transition-opacity duration-1000 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                style={{
                    maskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)'
                }}
            >
                <video
                    className="h-full w-full object-cover scale-110" // Slight scale to ensure coverage during movement
                    autoPlay
                    loop
                    muted
                    playsInline
                    onPlay={() => setIsLoaded(true)}
                    src="/videos/globe.mp4"
                />

                {/* Subtle Vignette Overlay for Depth */}
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(15,23,42,0.2)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.4)_100%)]" />
            </div>
        </div>
    );
}
