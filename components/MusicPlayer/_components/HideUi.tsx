"use client";

import { useState } from "react";

export default function HideUi({ children }: { children: React.ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const [canRestore, setCanRestore] = useState(false);

  return (
    <>
      <div className={hidden ? "invisible" : undefined}>{children}</div>

      {!hidden && (
        <button
          type="button"
          onClick={() => setHidden(true)}
          className="fixed bottom-6 right-6 z-40 text-2xl neon-lights-green"
        >
          hide
        </button>
      )}

      {hidden && (
        <div
          className="fixed inset-0 z-50"
          onMouseMove={() => setCanRestore(true)}
          onMouseLeave={() => setCanRestore(false)}
        >
          <button
            type="button"
            onClick={() => {
              setHidden(false);
              setCanRestore(false);
            }}
            className={`absolute top-6 left-1/2 -translate-x-1/2 text-2xl neon-lights-green transition-opacity ${
              canRestore ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            show interface
          </button>
        </div>
      )}
    </>
  );
}
