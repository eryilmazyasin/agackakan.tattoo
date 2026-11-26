import type { ComponentPropsWithoutRef } from "react";

export type SectionLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick"> & {
  href: string;
};
