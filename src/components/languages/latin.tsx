import type { ReactNode } from "react";

/**
 * يعزل النص اللاتيني (PHP, C#, JS ...) داخل الجمل العربية حتى لا تنقلب
 * علامات مثل # أو { } بسبب اتجاه RTL.
 */
export function Latin({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span dir="ltr" lang="en" className={className ? `lx-latin ${className}` : "lx-latin"}>
      {children}
    </span>
  );
}

/** يستبدل {name} في القالب بعنصر معزول الاتجاه. */
export function renderWithName(template: string, name: string): ReactNode[] {
  const parts = template.split("{name}");
  const nodes: ReactNode[] = [];
  parts.forEach((part, index) => {
    nodes.push(part);
    if (index < parts.length - 1) nodes.push(<Latin key={index}>{name}</Latin>);
  });
  return nodes;
}
