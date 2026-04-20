"use client";

import * as React from "react";

import type { ToastActionElement, ToastProps } from "@/components/ui/toast";

type ToastData = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
};

type State = {
  toasts: ToastData[];
};

type Listener = (state: State) => void;

let memoryState: State = { toasts: [] };
const listeners: Listener[] = [];

function emit(next: State) {
  memoryState = next;
  for (const listener of listeners) listener(memoryState);
}

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function toast(input: Omit<ToastData, "id">) {
  const id = createId();
  const nextToast: ToastData = { id, ...input };

  emit({ toasts: [nextToast, ...memoryState.toasts] });

  return {
    id,
    dismiss: () => dismiss(id),
  };
}

export function dismiss(id?: string) {
  if (!id) {
    emit({ toasts: [] });
    return;
  }

  emit({ toasts: memoryState.toasts.filter((t) => t.id !== id) });
}

export function useToast() {
  const [state, setState] = React.useState<State>(memoryState);

  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index >= 0) listeners.splice(index, 1);
    };
  }, []);

  return {
    ...state,
    toast,
    dismiss,
  };
}

export type { ToastData };
