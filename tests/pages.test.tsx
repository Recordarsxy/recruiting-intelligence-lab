import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Home from "../app/page";
import { DemoExperience } from "../components/demo-experience";

describe("portfolio homepage", () => {
  it("presents the case first, with demo and source entry points", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: "把猎头寻访方法，变成一套可运行的 AI 工作流。",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "开始 3 分钟体验" })).toHaveAttribute(
      "href",
      "/demo",
    );
    expect(screen.getByRole("link", { name: "查看公开源码" })).toHaveAttribute(
      "href",
      "https://github.com/Recordarsxy/recruiting-intelligence-lab",
    );
    expect(screen.getAllByRole("link", { name: /查看 V1.3 原型/ })[0]).toHaveAttribute(
      "href",
      "/v13",
    );
    expect(screen.getByText("我负责什么")).toBeInTheDocument();
    expect(screen.getByText("AI 协助什么")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /最初，我想解决的是筛选效率/ })).toBeInTheDocument();
    expect(screen.getByText(/岗位需求 → AI 岗位分析/)).toBeInTheDocument();
    expect(screen.getByText(/原版曾在获授权的企业环境中/)).toBeInTheDocument();
    expect(screen.getByText("V1.0")).toBeInTheDocument();
    expect(screen.getByText("V1.1")).toBeInTheDocument();
    expect(screen.getByText("V1.2")).toBeInTheDocument();
    expect(screen.getByText("V1.3")).toBeInTheDocument();
    expect(screen.getByText("Public Showcase")).toBeInTheDocument();
    expect(
      screen.getByText("公开作品集 Demo · 完全合成数据 · 本网站不收集访客数据"),
    ).toBeInTheDocument();
  });
});

describe("three-minute demo", () => {
  it("completes the full path and restarts without persisting state", async () => {
    const user = userEvent.setup();
    render(<DemoExperience />);

    expect(screen.getByRole("heading", { name: "阅读 JD" })).toBeInTheDocument();
    expect(screen.getByText(/预生成的模拟输出/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "生成岗位理解" }));
    expect(screen.getByRole("heading", { name: "生成岗位理解" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "审核搜索策略" }));
    expect(screen.getByRole("heading", { name: "审核搜索策略" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "运行模拟搜索" }));
    expect(screen.getByRole("heading", { name: "模拟搜索" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "查看人才分组" }));
    expect(screen.getByRole("heading", { name: "人才分组" })).toBeInTheDocument();
    expect(screen.getByText("高匹配")).toBeInTheDocument();
    expect(screen.getByText("待验证")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "查看评分证据" }));
    expect(screen.getByRole("heading", { name: "评分证据与信息缺口" })).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "继续查看 V1.3 完整原型" }),
    ).toHaveAttribute("href", "/v13");

    await user.click(screen.getByRole("button", { name: "一键重新体验" }));
    expect(screen.getByRole("heading", { name: "阅读 JD" })).toBeInTheDocument();
  });
});
