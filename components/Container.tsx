import type { ReactNode } from "react";

export function Container({ children }: Readonly<{ children: ReactNode }>) {
  return <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">{children}</div>;
}
