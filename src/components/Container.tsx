import type { PropsWithChildren } from "react";
export default function Container({ children }: PropsWithChildren) {
  return <section className="mx-auto max-w-6xl px-4">{children}</section>;
}

