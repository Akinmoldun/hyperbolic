import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { GPU_MARKETPLACE_ROWS } from "../data/homeData";
import {
  computeElementScrollProgress,
  computeFooterTraceState,
  computeNavScrollState,
  computeScrollStageProgress,
  computeStickyDeckCardTransform,
  computeWhyCircuitState,
  cycleTestimonialIndex,
  filterGpuListings,
  getNextAccordionIndex,
  validateNewsletterEmail,
} from "./interactive";

describe("Hyperbolic interactive helpers", () => {
  it("validates newsletter emails strictly", () => {
    assert.equal(validateNewsletterEmail("researcher@stanford.edu"), true);
    assert.equal(validateNewsletterEmail("  dev@hyperbolic.xyz "), true);
    assert.equal(validateNewsletterEmail(""), false);
    assert.equal(validateNewsletterEmail("not-an-email"), false);
    assert.equal(validateNewsletterEmail("user@domain"), false);
  });

  it("filters GPU marketplace rows by Supply vs Demand", () => {
    const supply = filterGpuListings(GPU_MARKETPLACE_ROWS, "supply");
    const demand = filterGpuListings(GPU_MARKETPLACE_ROWS, "demand");

    assert.equal(supply.length, 4);
    assert.equal(demand.length, 4);
    assert.ok(supply.every((r) => r.mode === "supply"));
    assert.ok(demand.every((r) => r.mode === "demand"));
  });

  it("handles accordion index selection cleanly", () => {
    assert.equal(getNextAccordionIndex(0, 1, false), 1);
    assert.equal(getNextAccordionIndex(1, 1, false), 1);
    assert.equal(getNextAccordionIndex(1, 1, true), -1);
    assert.equal(getNextAccordionIndex(0, -1, true), -1);
  });

  it("wraps testimonial carousel index safely", () => {
    assert.equal(cycleTestimonialIndex(0, -1, 6), 5);
    assert.equal(cycleTestimonialIndex(5, 1, 6), 0);
    assert.equal(cycleTestimonialIndex(2, 2, 6), 4);
    assert.equal(cycleTestimonialIndex(0, 1, 0), 0);
  });

  it("computes scroll stage mask position, curve progress, logo reveal, and compact navbar flag", () => {
    const top = computeScrollStageProgress(0, 900, 970);
    assert.equal(top.wireframeBlend, 0);
    assert.equal(top.curveProgress, 0);
    assert.equal(top.maskPositionPx, 900);
    assert.equal(top.showLogo, false);
    assert.equal(top.compactNav, false);

    const mid = computeScrollStageProgress(520, 900, 970);
    assert.ok(Math.abs(mid.curveProgress - 0.5) < 0.001);
    assert.ok(Math.abs(mid.maskPositionPx - 450) < 0.01);
    assert.equal(mid.showLogo, false);
    assert.equal(mid.compactNav, true);

    const scrolled = computeScrollStageProgress(970, 900, 970);
    assert.equal(scrolled.wireframeBlend, 1);
    assert.equal(scrolled.curveProgress, 1);
    assert.equal(scrolled.maskPositionPx, 0);
    assert.equal(scrolled.showLogo, true);
    assert.equal(scrolled.compactNav, true);
  });

  it("computes sticky deck card scale and fade opacity progression", () => {
    const idle = computeStickyDeckCardTransform(200, 900, 0, 3);
    assert.equal(idle.scale, 1);
    assert.equal(idle.opacity, 1);

    const halfway = computeStickyDeckCardTransform(-450, 900, 0, 3);
    assert.equal(halfway.scale, 0.97);
    assert.ok(Math.abs(halfway.opacity - (1 - 0.5 / 0.65)) < 0.001);

    const cleared = computeStickyDeckCardTransform(-650, 900, 0, 3);
    assert.equal(cleared.opacity, 0);

    const lastCard = computeStickyDeckCardTransform(-2200, 900, 2, 3);
    assert.equal(lastCard.scale, 1);
    assert.equal(lastCard.opacity, 1);
  });

  it("computes directional navbar compact morph and hide-on-down / glide-on-up states", () => {
    assert.deepEqual(computeNavScrollState(40, 0, false), {
      isCompact: false,
      isHidden: false,
    });
    assert.deepEqual(computeNavScrollState(320, 120, false), {
      isCompact: true,
      isHidden: true,
    });
    assert.deepEqual(computeNavScrollState(300, 320, true), {
      isCompact: true,
      isHidden: false,
    });
    assert.deepEqual(computeNavScrollState(321, 320, true), {
      isCompact: true,
      isHidden: true,
    });
  });

  it("computes Why Hyperbolic progressive circuit and 7x7 GPU matrix activation", () => {
    const idle = computeWhyCircuitState(0, 0, 0);
    assert.equal(idle.curve, 0);
    assert.equal(idle.clustersActive, false);
    assert.equal(idle.activeMatrixRows, 0);

    const mid = computeWhyCircuitState(0.5, 0.4, 0.45);
    assert.ok(mid.curve > 0.8);
    assert.equal(mid.clustersActive, true);
    assert.ok(mid.frameBorder > 0.5);
    assert.ok(mid.activeMatrixRows >= 3 && mid.activeMatrixRows <= 5);

    const full = computeWhyCircuitState(1, 1, 1);
    assert.equal(full.curve, 1);
    assert.equal(full.handle, 1);
    assert.equal(full.stemOut, 1);
    assert.equal(full.frameBorder, 1);
    assert.equal(full.matrixBus, 1);
    assert.equal(full.activeMatrixRows, 7);
  });

  it("computes element scroll progress and footer asymptote trace thresholds", () => {
    assert.equal(computeElementScrollProgress(0, 900, 2000, 600), 0);
    assert.equal(computeElementScrollProgress(3000, 900, 2000, 600), 1);

    const fMid = computeFooterTraceState(0.65);
    assert.ok(fMid.lineProgress > 0.7);
    assert.equal(fMid.dotRightActive, true);
    assert.equal(fMid.dotMidActive, true);
    assert.equal(fMid.dotLeftActive, false);
  });
});
