import { GuideShell } from "@/components/Guide/GuideShell";

export default function ServicesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <GuideShell>{children}</GuideShell>;
}
