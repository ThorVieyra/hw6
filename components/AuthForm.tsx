"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "../utils/supabase/auth";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { toast } from "sonner";

interface AuthFormProps {
  type: "login" | "register";
}

export function AuthForm({ type }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Validation
    if (!email || !password) {
      toast.error("Por favor preencha todos os campos");
      setIsLoading(false);
      return;
    }

    if (type === "register") {
      if (password !== confirmPassword) {
        toast.error("As senhas não correspondem");
        setIsLoading(false);
        return;
      }

      if (password.length < 6) {
        toast.error("A senha deve ter pelo menos 6 caracteres");
        setIsLoading(false);
        return;
      }

      // Sign up
      const { data, error } = await signUp(email, password);

      if (error) {
        toast.error(error);
      } else {
        toast.success("Conta criada! Por favor, verifique seu email para confirmar.");
        setTimeout(() => router.push("/login"), 2000);
      }
    } else {
      // Sign in
      const { data, error } = await signIn(email, password);

      if (error) {
        toast.error(error);
      } else {
        toast.success("Login realizado com sucesso!");
        setTimeout(() => router.push("/"), 2000);
      }
    }

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-sm">
      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="seu.email@exemplo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
          required
        />
      </div>

      {/* Password */}
      <div className="space-y-2">
        <Label htmlFor="password">Senha</Label>
        <Input
          id="password"
          type="password"
          placeholder="Mínimo 6 caracteres"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
          required
        />
      </div>

      {/* Confirm Password (only for register) */}
      {type === "register" && (
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirmar Senha</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="Confirme sua senha"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isLoading}
            required
          />
        </div>
      )}

      {/* Submit Button */}
      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Carregando..." : type === "login" ? "Entrar" : "Criar Conta"}
      </Button>
    </form>
  );
}
