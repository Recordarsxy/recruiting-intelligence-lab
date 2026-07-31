import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { V13Experience } from "../components/v13/v13-experience";
import { v13Scenario } from "../data/v13-scenario";

describe("V1.3 public showcase", () => {
  it("shows a safe, synthetic product shell without visitor inputs", () => {
    const { container } = render(<V13Experience />);

    expect(
      screen.getByText("PUBLIC SHOWCASE", { selector: "strong" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/预生成 AI 输出/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "返回作品集" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("heading", { name: "岗位工作台" })).toBeInTheDocument();
    expect(screen.getByText("海外 SaaS 销售负责人")).toBeInTheDocument();
    expect(container.querySelector("input")).toBeNull();
    expect(container.querySelector("textarea")).toBeNull();
  });

  it("demonstrates configured-AI analysis, rule versioning and strategy creation", async () => {
    const user = userEvent.setup();
    render(<V13Experience />);

    await user.click(screen.getByRole("button", { name: "生成岗位分析" }));
    expect(screen.getByRole("heading", { name: "AI 岗位分析" })).toBeInTheDocument();
    expect(screen.getAllByText(/预生成/).length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole("region", { name: "当前步骤：岗位分析已生成" }),
    ).toHaveFocus();

    await user.click(screen.getByRole("button", { name: "进入规则审核" }));
    expect(screen.getByRole("heading", { name: "规则版本 v1" })).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "当前步骤：规则 v1 已批准" }),
    ).toHaveFocus();
    expect(screen.getByRole("heading", { name: "硬条件" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "明确反证" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "分析岗位变化" }));
    expect(screen.getByRole("heading", { name: "规则版本 v2" })).toBeInTheDocument();
    expect(screen.getByText(/市场范围和早期亲自下场要求被收紧/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "制定自适应搜索策略" }));
    expect(screen.getByRole("heading", { name: "自适应搜索战役" })).toBeInTheDocument();
    expect(screen.getByText("首批校准与换向")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "人工确认策略" }));
    expect(
      screen.getByRole("button", { name: "启动第三方 ATS 实际搜索（公开版不可用）" }),
    ).toBeDisabled();
  });

  it("explains the original browser mechanism and continues with a synthetic snapshot", async () => {
    const user = userEvent.setup();
    render(<V13Experience />);

    await user.click(screen.getByRole("button", { name: "生成岗位分析" }));
    await user.click(screen.getByRole("button", { name: "进入规则审核" }));
    await user.click(screen.getByRole("button", { name: "分析岗位变化" }));
    await user.click(screen.getByRole("button", { name: "制定自适应搜索策略" }));
    await user.click(screen.getByRole("button", { name: "人工确认策略" }));

    await user.click(screen.getByRole("button", { name: "查看原运行机制" }));
    const mechanism = screen.getByRole("dialog", { name: "浏览器扩展原运行机制" });
    expect(
      within(mechanism).getByRole("button", { name: "关闭机制说明" }),
    ).toHaveFocus();
    await user.tab();
    expect(
      within(mechanism).getByRole("button", { name: "关闭机制说明" }),
    ).toHaveFocus();
    expect(within(mechanism).getByText("一次性配对")).toBeInTheDocument();
    expect(within(mechanism).getByText("后台心跳")).toBeInTheDocument();
    expect(within(mechanism).getByText("白名单读取")).toBeInTheDocument();
    expect(within(mechanism).getByText("断点恢复")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "浏览器扩展原运行机制" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "查看原运行机制" })).toHaveFocus();

    await user.click(screen.getByRole("button", { name: "查看合成结果快照" }));
    expect(screen.getByRole("heading", { name: "候选结果快照" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "高匹配" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "待验证" })).toBeInTheDocument();
    expect(screen.getByText("评分证据与信息缺口")).toBeInTheDocument();
  });

  it("shows API and connector boundaries in settings and resets in-memory progress", async () => {
    const user = userEvent.setup();
    render(<V13Experience />);

    await user.click(screen.getByRole("button", { name: "连接与设置" }));
    expect(screen.getByRole("heading", { name: "连接与设置" })).toBeInTheDocument();
    expect(screen.getByText(/配置 DeepSeek API 后生成岗位分析与搜索策略/)).toBeInTheDocument();
    expect(screen.getByText(/公开版未连接第三方 ATS/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "岗位管理" }));
    await user.click(screen.getByRole("button", { name: "生成岗位分析" }));
    expect(screen.getByRole("heading", { name: "AI 岗位分析" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "重新开始" }));
    expect(screen.queryByText(v13Scenario.analysis.headline)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "生成岗位分析" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "岗位工作台" })).toBeInTheDocument();
  });
});
