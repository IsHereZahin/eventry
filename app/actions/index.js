"use server";

import EmailTemplate from "@/components/payments/EmailTemplate";
import {
  createUser,
  findUserByCredentials,
  getEventById,
  onGoing,
  toggleInterested,
} from "@/db/queries";
import { get } from "mongoose";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Resend } from "resend";

// Register user
async function registerUser(formData) {
  "use server";
  try {
    const user = Object.fromEntries(formData);
    console.log("🚀 User object before saving:", user);

    await createUser(user);
    redirect("/login");
  } catch (error) {
    console.error("🔥 Registration failed:", error);
    throw error;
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
    await sendEmail(eventId, user);
  } catch (error) {
    console.error("Failed to update going status:", error);
  }

  revalidatePath("/");
  revalidatePath(`/details/${eventId}`);
  redirect(`/details/${eventId}`);
}

// send email bu Resend
async function sendEmail(eventId, user) {
  console.log("Sending email...");
  try {
    if (!eventId || !user) {
      throw new Error("Event ID and User ID are required");
    }

    const event = await getEventById(eventId);
    const resend = new Resend(process.env.RESEND_API_KEY);
    const message = `Dear you have been successfully registered for the event, ${event?.name}. Please carry this email and your official ID to the venue. We are excited to have you here.`;

    const sent = await resend.emails.send({
      from: "abcd@example.com", // on https://resend.com/domains please add your domain
      to: user.email,
      subject: `You have been successfully registered for ${event?.name}`,
      react: EmailTemplate({ message }),
    });
  } catch (error) {
    console.error("Failed to send email:", error);
  }
}

export { addGoingEvent, addInterestedEvent, performLogin, registerUser };