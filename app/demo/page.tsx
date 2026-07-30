import type { Metadata } from "next";
import { DemoExperience } from "../../components/demo-experience";

export const metadata: Metadata = {
  title: "3 分钟交互 Demo",
  description: "体验从 JD 理解到候选人证据评估的合成招聘案例。",
};

export default function DemoPage() {
  return <DemoExperience />;
}
