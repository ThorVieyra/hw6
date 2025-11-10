"use client";

import Link from "next/link";
import { AuthForm } from "../../components/AuthForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { LogIn } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-full max-w-md">
          <Card>
            <CardHeader className="space-y-1">
              <div className="flex items-center justify-center mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <LogIn className="h-6 w-6 text-primary" />
                </div>
              </div>
              <CardTitle className="text-center text-2xl">Entrar</CardTitle>
              <CardDescription className="text-center">
                Acesse sua conta para continuar
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AuthForm type="login" />
              <div className="mt-6 text-center text-sm text-muted-foreground">
                <p>
                  Não tem uma conta?{" "}
                  <Link href="/register" className="font-medium text-primary hover:underline">
                    Criar nova conta
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
