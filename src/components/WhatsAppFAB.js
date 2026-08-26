"use client";

import { MessageCircle } from "lucide-react";
import company from "@/data/company";

export default function WhatsAppFAB() {
  return (
    <a
      href={company.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1DA851] hover:shadow-xl transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
      aria-label="Chat on WhatsApp"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <MessageCircle size={26} strokeWidth={2} />
    </a>
  );
}
