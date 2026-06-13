"use client";

import { useToastStore } from "@/store/useToastStore";

const toneMap = {
  success: "border-quest-green/35 bg-white text-quest-navy",
  error: "border-quest-coral/35 bg-white text-quest-navy",
  info: "border-quest-teal/35 bg-white text-quest-navy"
};

export function ToastViewport() {
  const items = useToastStore((state) => state.items);
  const removeToast = useToastStore((state) => state.removeToast);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[80] flex max-w-sm flex-col gap-3">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => removeToast(item.id)}
          className={`pointer-events-auto rounded-[24px] border px-4 py-3 text-left shadow-card ${toneMap[item.tone]}`}
        >
          <p className="font-black">{item.title}</p>
          {item.description ? <p className="mt-1 text-sm text-quest-muted">{item.description}</p> : null}
        </button>
      ))}
    </div>
  );
}
