const { average } = require("../src/calculator");

describe("average", () => {
  test("should calculate average", () => {
    expect(average([2, 4, 6])).toBe(100);
  });
});