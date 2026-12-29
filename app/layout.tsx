export const metadata = {
  title: 'HomeCare Match Romania',
  description: 'Marketplace for elderly home care in Romania',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
