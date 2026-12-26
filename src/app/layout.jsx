import '@/app/globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { RoscaProvider } from '@/context/RoscaContext';
import { LanguageProvider } from '@/context/LanguageContext';

export const metadata = {
  title: 'Kafala ROSCA | Rotating Savings & Credit System',
  description: 'Smart, transparent Committee & Bisi management system with Admin dashboard, Urdu & English support, and Warm Brown theme.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-brown-950 text-brown-100 min-h-screen selection:bg-brown-500 selection:text-brown-950">
        <LanguageProvider>
          <AuthProvider>
            <RoscaProvider>
              {children}
            </RoscaProvider>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
