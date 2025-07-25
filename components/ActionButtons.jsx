"use client";

import { addInterestedEvent } from "@/app/actions";
import { useAuth } from "@/app/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export default function ActionButtons({ eventId, interestedUserIds, goingUserIds, fromDetails }) {
  const { auth } = useAuth();
  const isInterested = interestedUserIds?.includes(auth?.id);
  const [interested, setInterested] = useState(isInterested);
  const isGoing = goingUserIds?.includes(auth?.id);
  const [going, setGoing] = useState(isGoing);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  async function toggleInterest() {
    if (!auth) {
      router.push("/login");
      return;
    }

    try {
      await addInterestedEvent(eventId, auth.id);
      setInterested(!interested);
    } catch (error) {
      console.error("Failed to toggle interest:", error);
      // Optionally show user-friendly error message
    }
  }

  const markGoing = () => {
    if (auth) {
      router.push(`/payment/${eventId}`);
    } else {
      router.push("/login");
    }
  };

  return (
    <div className={`w-full flex gap-4 mt-4 ${fromDetails && "flex-1"}`}>
      <button 
        onClick={() => startTransition(() => toggleInterest())} 
        disabled={isPending}
        className={`w-full ${
          interested 
            ? "bg-indigo-600 hover:bg-indigo-800" 
            : "bg-[#464849] hover:bg-[#3C3D3D]"
        } py-2 px-2 rounded-md border border-[#5F5F5F]/50 shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors`}
      >
        {isPending ? "Loading..." : "Interested"}
      </button>
      <button
        onClick={markGoing}
        disabled={auth && going}
        className={`w-full ${
          going 
            ? "bg-teal-400 hover:bg-teal-500 text-white" 
            : "bg-[#464849] hover:bg-[#3C3D3D]"
        } py-2 px-2 rounded-md border border-[#5F5F5F]/50 shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors`}
      >
        Going
      </button>
    </div>
  );
}