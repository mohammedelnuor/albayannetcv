// src/app/layout.tsx
import type { ReactNode } from "react";

// app/layout.tsx
export const metadata = {
  title: 'Albayan',
  description: 'مؤسسة تشيد البيان للأعمال المساحية والمقاولات العامة',
}


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
