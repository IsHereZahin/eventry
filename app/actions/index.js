"use server";

import {
  createUser,
  findUserByCredentials,
  onGoing,
  toggleInterested,
} from "@/db/queries";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// Register user
async function registerUser(formData) {
  try {
    const user = Object.fromEntries(formData);
    const created = await createUser(user);
    redirect("/login");
  } catch (error) {
    console.error("Registration failed:", error);
    throw new Error("Failed to register user");
  }
}

// Perform login
async function performLogin(formData) {
  try {
    const credential = {};
    credential.email = formData.get("email");
    credential.password = formData.get("password");

    if (!credential.email || !credential.password) {
      throw new Error("Email and password are required");
    }

    const found = await findUserByCredentials(credential);
    if (!found) {
      throw new Error("Invalid credentials");
    }

    return found;
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
}

// Add interested event
async function addInterestedEvent(eventId, authId) {
  try {
    if (!eventId || !authId) {
      throw new Error("Event ID and User ID are required");
    }

    await toggleInterested(eventId, authId);

    // Revalidate both the home page and the specific event page
    revalidatePath("/");
    revalidatePath(`/details/${eventId}`);
  } catch (error) {
    console.error("Failed to toggle interest:", error);
    throw new Error("Failed to update interest status");
  }
}

// Add going event
async function addGoingEvent(eventId, user) {
  if (!eventId || !user) {
    throw new Error("Event ID and User ID are required");
  }

  try {
    await onGoing(eventId, user?.id);
  } catch (error) {
    console.error("Failed to update going status:", error);
  }

  revalidatePath("/");
  revalidatePath(`/details/${eventId}`);
  redirect(`/details/${eventId}`);
}

export { addGoingEvent, addInterestedEvent, performLogin, registerUser };