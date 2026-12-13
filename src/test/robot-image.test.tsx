import { cleanup, render, screen } from "@testing-library/react";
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

  it("shows one picture and no controls at all", () => {
    render(<RobotImage />);
    expect(screen.getAllByRole("img")).toHaveLength(1);
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(screen.queryByRole("application")).toBeNull();
  });

  it("shows the DECODE picture with no controls either", () => {
    render(<RobotImage robot="decode" />);
    expect(screen.getAllByRole("img")).toHaveLength(1);
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(screen.getByRole("img")).toHaveAttribute("alt", "Slingshot #20240 DECODE competition robot");
  });
});
