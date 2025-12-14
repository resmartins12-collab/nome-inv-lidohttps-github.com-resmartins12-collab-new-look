"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      const { data, error } = await supabase.auth.getSession();
      
      if (error) {
        console.error("Erro na autenticação:", error);
        router.push("/");
        return;
      }
      
      if (data.session) {
        // Verificar se usuário já existe no banco
        const { data: existingUser } = await supabase
          .from("users")
          .select("*")
          .eq("id", data.session.user.id)
          .single();
        
        // Se não existe, criar com créditos iniciais
        if (!existingUser) {
          await supabase.from("users").insert({
            id: data.session.user.id,
            email: data.session.user.email,
            credits: 3, // 3 créditos grátis
          });
        }
        
        router.push("/");
      }
    };

    handleCallback();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600">Autenticando...</p>
      </div>
    </div>
  );
}
