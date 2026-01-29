import { supabase } from "./supabase.js";

let currentUser = null;
let currentProfile = null;

export async function initAuth() {
  const { data } = await supabase.auth.getSession();
  if (data.session) {
    await hydrateUser(data.session.user);
  }

  supabase.auth.onAuthStateChange(async (_event, session) => {
    if (session?.user) {
      await hydrateUser(session.user);
    } else {
      currentUser = null;
      currentProfile = null;
      document.body.classList.remove("authed");
    }
  });
}

async function hydrateUser(user) {
  currentUser = user;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  currentProfile = profile;
  document.body.classList.add("authed");

  document.dispatchEvent(
    new CustomEvent("auth:ready", { detail: { user, profile } })
  );
}

export async function signUp(email, password, username) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password
  });

  if (error) throw error;

  await supabase.from("profiles").insert({
    id: data.user.id,
    username
  });
}

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) throw error;
}

export async function signOut() {
  await supabase.auth.signOut();
}

export function getUser() {
  return { user: currentUser, profile: currentProfile };
}