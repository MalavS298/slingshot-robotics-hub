import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { RobotImage, robotConfigs } from "@/components/robot-image";

afterEach(cleanup);

describe("Static robot pictures", () => {
  it("uses BIOBUZZ for the current 2026–27 robot", () => {
    expect(robotConfigs.biobuzz.game).toBe("BIOBUZZ");
    expect(robotConfigs.biobuzz.season).toBe("2026–27");
  });

  it("uses DECODE for the past 2025–26 robot with a different image", () => {
    expect(robotConfigs.decode.game).toBe("DECODE");
    expect(robotConfigs.decode.season).toBe("2025–26");
    expect(robotConfigs.decode.image).not.toBe(robotConfigs.biobuzz.image);
  });

  it("keeps one static picture without pan or zoom controls", () => {
    render(<RobotImage />);
    expect(screen.getAllByRole("img")).toHaveLength(1);
    expect(screen.queryByRole("button", { name: /zoom|reset view/i })).toBeNull();
    expect(screen.queryByRole("application")).toBeNull();
  });

  it("keeps the DECODE picture static with selectable subsystems", () => {
    render(<RobotImage robot="decode" />);
    expect(screen.getAllByRole("img")).toHaveLength(1);
    expect(screen.getAllByRole("button", { name: /^Locate / })).toHaveLength(4);
    expect(screen.getByRole("img")).toHaveAttribute("alt", "Slingshot #20240 DECODE competition robot");
  });

  it.each(["biobuzz", "decode"] as const)("synchronizes every %s square with its list and description", (robot) => {
    render(<RobotImage robot={robot} />);
    const details = screen.getByRole("region", { name: `${robotConfigs[robot].game} subsystem details` });
    for (const system of robotConfigs[robot].systems) {
      fireEvent.click(screen.getByRole("button", { name: `Locate ${system.name}` }));
      expect(within(details).getByRole("heading", { name: system.name })).toBeInTheDocument();
      expect(details).toHaveTextContent(system.description);
      expect(screen.getByRole("button", { name: `Learn about ${system.name}` })).toHaveAttribute("aria-pressed", "true");
    }
    const first = robotConfigs[robot].systems[0]!;
    fireEvent.click(screen.getByRole("button", { name: `Learn about ${first.name}` }));
    expect(screen.getByRole("button", { name: `Locate ${first.name}` })).toHaveAttribute("aria-pressed", "true");
    expect(within(details).getByRole("heading", { name: first.name })).toBeInTheDocument();
  });

  it("omits the two removed BIOBUZZ entries and includes lights under Ball Blocker", () => {
    render(<RobotImage />);
    expect(screen.getAllByRole("button", { name: /^Locate / })).toHaveLength(5);
    expect(screen.queryByRole("button", { name: /Butterfly Drivetrain|Ball Blocker Lights/ })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Locate Ball Blocker" }));
    expect(screen.getByRole("region")).toHaveTextContent("square lights mounted on it");
  });
});
