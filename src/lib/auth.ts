// Funções de autenticação simplificadas (sem Supabase por enquanto)

interface User {
  id: string;
  email: string;
  name: string;
  credits: number;
}

// Simulação de usuário logado (localStorage)
export async function signUp(email: string, password: string, name: string) {
  try {
    // Simulação de cadastro
    const user: User = {
      id: Math.random().toString(36).substring(7),
      email,
      name,
      credits: 5, // 5 créditos grátis
    };
    
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("isAuthenticated", "true");
    
    return { success: true, user };
  } catch (error) {
    return { success: false, error: "Erro ao criar conta" };
  }
}

export async function signIn(email: string, password: string) {
  try {
    // Simulação de login
    const storedUser = localStorage.getItem("user");
    
    if (storedUser) {
      const user = JSON.parse(storedUser);
      localStorage.setItem("isAuthenticated", "true");
      return { success: true, user };
    }
    
    // Se não existe, cria um novo
    const user: User = {
      id: Math.random().toString(36).substring(7),
      email,
      name: email.split("@")[0],
      credits: 5,
    };
    
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("isAuthenticated", "true");
    
    return { success: true, user };
  } catch (error) {
    return { success: false, error: "Erro ao fazer login" };
  }
}

export async function signOut() {
  localStorage.removeItem("isAuthenticated");
  return { success: true };
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("isAuthenticated") === "true";
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null;
  const storedUser = localStorage.getItem("user");
  return storedUser ? JSON.parse(storedUser) : null;
}

export function updateUserCredits(credits: number) {
  const user = getCurrentUser();
  if (user) {
    user.credits = credits;
    localStorage.setItem("user", JSON.stringify(user));
  }
}
