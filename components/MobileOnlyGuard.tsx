"use client";

import { useEffect, useState } from "react";
import { Smartphone, QrCode } from "lucide-react";

export function MobileOnlyGuard({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Avoid hydration mismatch - show children during SSR
  if (!mounted) {
    return <>{children}</>;
  }

  if (!isMobile) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background via-background to-muted p-6 text-center">
        <div className="max-w-md">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <Smartphone className="h-10 w-10 text-primary" aria-hidden="true" />
          </div>

          <h1 className="font-display text-2xl font-bold">
            Application Mobile Uniquement
          </h1>

          <p className="mt-4 text-muted-foreground">
            Cette application est conçue exclusivement pour les appareils
            mobiles. Scannez le QR code avec votre smartphone pour y accéder.
          </p>

          <div className="mx-auto mt-8 inline-flex flex-col items-center gap-4 rounded-xl bg-white p-6 shadow-lg">
            <QrCode className="h-32 w-32 text-foreground" aria-hidden="true" />
            <p className="text-sm font-medium text-muted-foreground">
              nouvelleappaward.netlify.app
            </p>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            Ou redimensionnez votre fenêtre à moins de 768px de largeur.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
