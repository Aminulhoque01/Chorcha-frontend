import FAQSection from "@/components/Pages/Faq/Faq";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "My Message | Job-Posting website",
  description: "My Message page",
  keywords: ["my message", "page", "example"],
};
const page = () => {
  return <FAQSection />;
};

export default page;
