const { describe, test } = require("node:test");
const assert = require("node:assert/strict");
const EventEmitter = require("node:events");

const getRequestBody = require("../../../src/utils/getRequestBody");

describe("getRequestBody", () => {
  test("should parse the request body", async () => {
    const req = new EventEmitter();

    const util = getRequestBody(req);

    req.emit(
      "data",
      JSON.stringify({
        task: "Task 1",
        completed: false,
      }),
    );

    req.emit("end");

    const result = await util;

    assert.deepEqual(result, {
      task: "Task 1",
      completed: false,
    });
  });

  test("should reject when request body contains invalid JSON", async () => {
    const req = new EventEmitter();

    const util = getRequestBody(req);

    req.emit("data", '{"task":"Task 1"');
    req.emit("end");

    await assert.rejects(util, SyntaxError);
  });

  test("should reject when request emits an error", async () => {
    const req = new EventEmitter();

    const expectedError = new Error("Request stream error");

    const util = getRequestBody(req);

    req.emit("error", expectedError);

    await assert.rejects(util, (error) => {
      assert.equal(error, expectedError);
      assert.equal(error.message, "Request stream error");

      return true;
    });
  });

  test("should parse request body received in multiple chuncks", async () => {
    const req = new EventEmitter();

    const util = getRequestBody(req);

    req.emit("data", '{"task":');
    req.emit("data", '"Task 1",');
    req.emit("data", '"completed":');
    req.emit("data", "false}");

    req.emit("end");

    const result = await util;

    assert.deepEqual(result, {
      task: "Task 1",
      completed: false,
    });
  });
});
