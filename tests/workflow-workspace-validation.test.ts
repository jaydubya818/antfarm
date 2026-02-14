/**
 * Regression test: validates that the workflow workspace structure is correct.
 * Added as part of test-workflow-validation to ensure workspace directories
 * and permissions are properly set up for bug-fix workflow agents.
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

describe("workflow workspace validation", () => {
  it("should have required source directories in the antfarm repo", () => {
    const repoRoot = path.resolve(import.meta.dirname, "..");
    for (const dir of ["src", "dist", "tests"]) {
      assert.ok(
        fs.existsSync(path.join(repoRoot, dir)),
        `Expected directory '${dir}' to exist in repo root`
      );
    }
  });

  it("should have a valid package.json with build script", () => {
    const repoRoot = path.resolve(import.meta.dirname, "..");
    const pkg = JSON.parse(
      fs.readFileSync(path.join(repoRoot, "package.json"), "utf-8")
    );
    assert.ok(pkg.scripts?.build, "package.json should have a build script");
  });
});
