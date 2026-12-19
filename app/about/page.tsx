import type { Metadata } from "next";
import { AboutView } from "@/components/views/AboutView";

export const metadata: Metadata = {
  title: "About us",
  description: "The story, values and process behind Jacket Masters.",
};

export default function AboutPage() {
  return <AboutView />;
}
