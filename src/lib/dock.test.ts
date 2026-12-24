import { describe, expect, it } from "vitest";
import { MAGNIFY, itemCenter, magnify, nextInView, onShowAll, pointerInRow, showAll, dockScroll } from "./dock";

describe("pointerInRow", () => {
  it("puts a pointer over an item's center on that item, past the row's padding", () => {
    const rowLeft = 300;
    for (const index of [0, 4, 8]) {
      const onScreen = rowLeft + MAGNIFY.pad + itemCenter(index);
      expect(pointerInRow(onScreen, rowLeft)).toBe(itemCenter(index));
    }
  });
});

describe("showAll", () => {
  it("reaches the grid until it stops listening", () => {
    const target = new EventTarget();
    let calls = 0;
    const stop = onShowAll(() => calls++, target);
    showAll(target);
    stop();
    showAll(target);
    expect(calls).toBe(1);
  });
});

describe("magnify", () => {
  const centers = [0, 1, 2, 3, 4, 5, 6].map(itemCenter);

  it("leaves every item alone without a pointer", () => {
    const { items, grow } = magnify(null, centers);
    expect(items.every((i) => i.scale === 1 && i.shift === 0)).toBe(true);
    expect(grow).toBe(0);
  });

  it("grows the item under the pointer most, its neighbours less and far items not at all", () => {
    const { items } = magnify(centers[3], centers);
    expect(items[3].scale).toBeCloseTo(MAGNIFY.max);
    expect(items[2].scale).toBeGreaterThan(1);
    expect(items[2].scale).toBeLessThan(items[3].scale);
    expect(items[2].scale).toBeCloseTo(items[4].scale);
    expect(items[0].scale).toBe(1);
  });

  it("pushes neighbours apart so no two magnified items overlap", () => {
    for (let x = 0; x <= centers[6]; x += 3) {
      const { items } = magnify(x, centers);
      for (let i = 1; i < items.length; i++) {
        const left = centers[i - 1] + items[i - 1].shift + (MAGNIFY.size * items[i - 1].scale) / 2;
        const right = centers[i] + items[i].shift - (MAGNIFY.size * items[i].scale) / 2;
        expect(right - left).toBeGreaterThanOrEqual(MAGNIFY.gap - 0.001);
      }
    }
  });

  it("spreads the added width evenly to both sides", () => {
    const { items, grow } = magnify(centers[3], centers);
    expect(grow).toBeGreaterThan(0);
    expect(items[0].shift).toBeCloseTo(-grow / 2);
    expect(items[6].shift).toBeCloseTo(grow / 2);
  });
});

describe("nextInView", () => {
  const seen = (slug: string, isIntersecting: boolean) => ({ slug, isIntersecting });

  it("adds what enters and drops what leaves", () => {
    const first = nextInView(new Set(), [seen("suite", true), seen("veda", true), seen("kernal", false)]);
    expect([...first]).toEqual(["suite", "veda"]);
    expect([...nextInView(first, [seen("suite", false), seen("kernal", true)])]).toEqual(["veda", "kernal"]);
  });

  it("returns the same set when nothing changes, so React can skip the render", () => {
    const current = new Set(["suite"]);
    expect(nextInView(current, [seen("suite", true), seen("veda", false)])).toBe(current);
  });
});

describe("dockScroll", () => {
  const box = { scrollLeft: 200, clientWidth: 300 };

  it("goes back to the start when no card is marked", () => {
    expect(dockScroll(null, box)).toBe(0);
    expect(dockScroll(null, { ...box, scrollLeft: 0 })).toBeNull();
  });

  it("centres a marked item that is out of sight, and leaves one in view alone", () => {
    expect(dockScroll({ offsetLeft: 600, offsetWidth: 44 }, box)).toBe(472);
    expect(dockScroll({ offsetLeft: 300, offsetWidth: 44 }, box)).toBeNull();
  });
});
