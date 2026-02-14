import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getDb } from "../db.js";

describe("workflow pipeline validation", () => {
  it("should have a valid database connection for workflow operations", () => {
    const db = getDb();
    assert.ok(db, "Database connection should be established");
    // Verify the runs table exists (required for workflow pipeline)
    const tables = db
      .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='runs'")
      .all();
    assert.ok(tables.length > 0, "runs table must exist for workflow pipeline");
  });
});
