import { authenticate } from "../src/auth";

it("accepts a valid bearer token", () => {
  expect(authenticate("Bearer header.payload.signature")).toBe(true);
});
