import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import astro from "../astro.config.mjs";

const wrangler = readFileSync("wrangler.jsonc", "utf8");

it("R-005 部署域名和页面里写的规范网址一致，错误网址走 404 页", () => {
  const host = wrangler.match(/"pattern": "([^"]+)", "custom_domain": true/)?.[1];
  expect(host).toBe("prompt.xiaoming728.com");
  expect(astro.site).toBe(`https://${host}`);
  expect(wrangler).toContain('"not_found_handling": "404-page"');
});
