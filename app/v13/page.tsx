import type { Metadata } from "next";
import { V13Experience } from "../../components/v13/v13-experience";

export const metadata: Metadata = {
  title: "V1.3 Public Showcase",
  description:
    "Recruiting Intelligence Lab V1.3 脱敏交互展示：岗位分析、规则版本、自适应搜索策略与候选人证据评估。",
  alternates: { canonical: "/v13" },
  openGraph: {
    url: "/v13",
    title: "V1.3 Public Showcase · Recruiting Intelligence Lab",
    description: "使用合成资料体验一套由 AI、人工安全门和浏览器扩展组成的招聘寻访工作流。",
    images: [
      {
        url: "/og-cover.png",
        width: 1731,
        height: 909,
        alt: "Recruiting Intelligence Lab 招聘工作流抽象图",
      },
    ],
  },
};

export default function V13Page() {
  return <V13Experience />;
}
