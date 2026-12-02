"use client"

import Link from "next/link"
import { createClient } from "@/lib/supabase/client";

import { useState, useEffect } from "react";
import { User } from "@supabase/supabase-js";

export default function ButtonAdmin(){
    const [user, setUser] = useState<User | null>(null);
    
        useEffect(() => {
            const supabase = createClient();
    
            supabase.auth.getUser().then(({ data }) => setUser(data.user));
     
            const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
                setUser(session?.user ?? null);
            });
    
            return () => subscription.unsubscribe();
        }, []);
    
        

    if (user?.app_metadata.role !== "admin") return null;

    return(
        <Link href="/admin">Admin</Link>
    )
}