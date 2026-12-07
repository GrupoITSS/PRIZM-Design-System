import { describe, expectTypeOf, it } from "vitest";
import type { TreeDropPosition, TreeMove, TreeProps } from "./index";

describe("Tree: tipos exportados", () => {
  it("exporta TreeMove e TreeDropPosition, os tipos de onMove e canDrop", () => {
    expectTypeOf<TreeDropPosition>().toEqualTypeOf<"before" | "after" | "inside">();
    expectTypeOf<TreeMove["position"]>().toEqualTypeOf<TreeDropPosition>();
    expectTypeOf<Parameters<NonNullable<TreeProps["onMove"]>>[0]>().toEqualTypeOf<TreeMove>();
    expectTypeOf<Parameters<NonNullable<TreeProps["canDrop"]>>[0]>().toEqualTypeOf<TreeMove>();
  });
});
