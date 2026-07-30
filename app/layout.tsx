import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://recruiting-intelligence-lab-shawn.shawnxu331.chatgpt.site"),
  title: {
    default: "Recruiting Intelligence Lab · Shawn Xu",
    template: "%s · Recruiting Intelligence Lab",
  },
  description:
    "把猎头寻访方法变成可运行的 AI 工作流：一个关于 JD 理解、搜索策略与候选人证据评估的交互作品。",
  authors: [{ name: "Shawn Xu" }],
  openGraph: {
    url: "https://recruiting-intelligence-lab-shawn.shawnxu331.chatgpt.site",
    title: "Recruiting Intelligence Lab",
    description: "把猎头寻访方法，变成一套可运行的 AI 工作流。",
    type: "website",
    locale: "zh_CN",
    images: [{ url: "/og-cover.png", width: 1731, height: 909, alt: "招聘工作流的编辑型抽象图" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Recruiting Intelligence Lab",
    description: "把猎头寻访方法，变成一套可运行的 AI 工作流。",
    images: ["/og-cover.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f3f0e8",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
