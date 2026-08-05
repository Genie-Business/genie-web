"use client";

import { useEffect, useRef } from "react";
import { createGenieScene, type GenieSceneHandle } from "./genie-scene-core";

/**
 * Mounts the vanilla Three.js genie scene inside a full-size container.
 * All Three.js state lives in genie-scene-core.ts — this component only
 * owns the React mount/unmount lifecycle and forwards pointer position.
 */
export function GenieScene({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<GenieSceneHandle | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handle = createGenieScene(container);
    handleRef.current = handle;

    function onPointerMove(event: PointerEvent) {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      handleRef.current?.setPointer(nx, ny);
    }
    window.addEventListener("pointermove", onPointerMove);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      handle.destroy();
      handleRef.current = null;
    };
  }, []);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}
