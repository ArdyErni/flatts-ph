import type { Metadata } from "next";
import { DemoComplete } from "@/components/DemoComplete";
export const metadata: Metadata = { title: "Demo only — No order placed" };
export default function CompletePage() {
  return (
    <div className="shell page-space">
      <DemoComplete />
    </div>
  );
}
