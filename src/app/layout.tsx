import type {Metadata} from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';
import { HazardReportsProvider } from '@/context/HazardReportsContext';
import { FirebaseClientProvider } from '@/firebase';
import { NeedsProvider } from '@/context/NeedsContext';
import { IoTDeviceProvider } from '@/context/IoTDeviceContext';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'SamudraSetu - Crowdsourced Ocean Hazard Reporting',
  description: 'Protecting Coastal Communities Through Crowdsourced Intelligence',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning>
          <FirebaseClientProvider>
            <HazardReportsProvider>
              <NeedsProvider>
                <IoTDeviceProvider>
                  <div className="flex flex-col min-h-screen">
                      <Header />
                      <main className="flex-grow">
                          {children}
                      </main>
                      <Footer />
                  </div>
                  <Toaster />
                  <Script
  src="https://dev.privyzen.com/embed/dsar.js"
  data-slug="g3-workspace-9cm7"
  data-domain="01a2985b-0270-766a-936e-2a08ca5c8f04"
  strategy="afterInteractive"
/>
                </IoTDeviceProvider>
              </NeedsProvider>
            </HazardReportsProvider>
          </FirebaseClientProvider>
      </body>
    </html>
  );
}
