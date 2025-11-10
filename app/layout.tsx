"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { DataProvider } from "../contexts/DataContext";
import { AuthProvider } from "../contexts/AuthContext";
import { UserMenu } from "../components/UserMenu";
import { Toaster } from "../components/ui/sonner";
import { LayoutDashboard, Wallet, ListTodo, Code } from "lucide-react";
import "../styles/globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    {
      href: "/",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/financas",
      label: "Finanças",
      icon: Wallet,
    },
    {
      href: "/tarefas",
      label: "Tarefas",
      icon: ListTodo,
    },
  ];

  return (
    <html lang="pt-BR" className="dark">
      <body>
        <AuthProvider>
          <DataProvider>
            <div className="min-h-screen bg-background">
              <Toaster />
              {/* Header */}
              <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container mx-auto px-4">
                  <div className="flex h-16 items-center justify-between">
                    <Link href="/" className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Code className="h-6 w-6 text-primary" />
                      </div>
                      <div className="hidden sm:block">
                        <h1 className="text-lg text-foreground">Gerenciador Pessoal</h1>
                      <p className="text-xs text-muted-foreground">
                        Next.js + TypeScript + Supabase
                      </p>
                    </div>
                  </Link>

                  <nav className="flex items-center gap-1">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          <span className="hidden sm:inline">{item.label}</span>
                        </Link>
                      );
                    })}
                  </nav>

                  {/* User Menu */}
                  <UserMenu />
                </div>
              </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 max-w-7xl">
              {children}
            </main>

            {/* Footer */}
            <footer className="border-t border-border mt-12">
              <div className="container mx-auto px-4 py-6">
                <div className="text-center text-sm text-muted-foreground">
                  <p>Desenvolvido com Next.js App Router, TypeScript e Supabase</p>
                  <p className="mt-1">Projeto educacional para iniciantes em programação 💻</p>
                </div>
              </div>
            </footer>
          </div>
          </DataProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
