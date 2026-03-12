import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import ThemeRegistry from '@/theme/ThemeRegistry';

export const metadata: Metadata = {
  title: 'Next.js SSR + MUI Wrapper',
  description: 'Template Next.js SSR sử dụng MUI với common components và theme variables.'
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="vi">
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
