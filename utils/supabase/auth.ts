"use client";

import { supabase } from "./client";
import { AuthError, AuthApiError } from "@supabase/supabase-js";

/**
 * Sign up a new user with email and password
 * @param email User's email address
 * @param password User's password (min 6 characters)
 * @returns User data or error
 */
export async function signUp(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error("Sign up error:", error);
    return {
      data: null,
      error: error instanceof AuthError ? error.message : "Sign up failed",
    };
  }
}

/**
 * Sign in an existing user with email and password
 * @param email User's email address
 * @param password User's password
 * @returns Session data or error
 */
export async function signIn(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error("Sign in error:", error);
    return {
      data: null,
      error: error instanceof AuthError ? error.message : "Sign in failed",
    };
  }
}

/**
 * Sign out the current user
 * @returns Success or error
 */
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error("Sign out error:", error);
    return {
      error: error instanceof AuthError ? error.message : "Sign out failed",
    };
  }
}

/**
 * Get the current user session
 * @returns Current session or null
 */
export async function getCurrentSession() {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  } catch (error) {
    console.error("Get session error:", error);
    return null;
  }
}

/**
 * Get the current authenticated user
 * @returns Current user or null
 */
export async function getCurrentUser() {
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error) throw error;
    return data.user;
  } catch (error) {
    console.error("Get user error:", error);
    return null;
  }
}

/**
 * Watch for auth state changes
 * @param callback Function to call when auth state changes
 * @returns Unsubscribe function
 */
export function onAuthStateChange(
  callback: (isAuthenticated: boolean, user: any) => void
) {
  const { data } = supabase.auth.onAuthStateChange((event, session) => {
    const user = session?.user || null;
    callback(!!user, user);
  });

  return data?.subscription?.unsubscribe || (() => {});
}
