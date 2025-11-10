"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../contexts/AuthContext";
import { signOut } from "../utils/supabase/auth";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { LogOut, User } from "lucide-react";

export function UserMenu() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast.error(error);
    } else {
      toast.success("Desconectado com sucesso!");
      router.push("/login");
    }
    setIsOpen(false);
  };

  if (isLoading) {
    return (
      <div className="w-10 h-10 bg-muted rounded-lg animate-pulse" />
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/login">
          <Button variant="outline" size="sm">
            Entrar
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
      >
        <div className="p-1.5 bg-primary/10 rounded-lg">
          <User className="h-4 w-4 text-primary" />
        </div>
        <span className="text-sm font-medium text-foreground hidden sm:block truncate max-w-[150px]">
          {user?.email?.split("@")[0]}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
          <div className="px-4 py-3 border-b border-border">
            <p className="text-sm font-medium text-foreground">Conectado como</p>
            <p className="text-xs text-muted-foreground truncate mt-1">
              {user?.email}
            </p>
          </div>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors text-left"
          >
            <LogOut className="h-4 w-4" />
            Sair
          </button>
        </div>
      )}
    </div>
  );
}
