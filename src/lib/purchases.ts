import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { useAuth } from "./auth";

export async function hasPurchased(userId: string): Promise<boolean> {
  const { data } = await supabase
    .from("purchases")
    .select("id")
    .eq("user_id", userId)
    .eq("product", "full_access")
    .maybeSingle();
  return !!data;
}

export function usePurchase() {
  const { user } = useAuth();
  const [purchased, setPurchased] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setPurchased(false);
      setLoading(false);
      return;
    }
    hasPurchased(user.id).then((v) => {
      setPurchased(v);
      setLoading(false);
    });
  }, [user]);

  return { purchased, loading };
}

export function isFreeTier(lessonNumber: number): boolean {
  return lessonNumber === 1;
}

export async function createCheckout(origin: string): Promise<string> {
  const { data, error } = await supabase.functions.invoke("create-checkout", {
    body: { origin },
  });
  if (error) throw new Error(error.message);
  return data.url;
}
