const { Builder, By, until } = require("selenium-webdriver");

(async function run() {
  const driver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.get("http://localhost:3000/");

    // Wait for brand text
    await driver.wait(until.elementLocated(By.css(".brand")), 8000);

    // Wait for posts or skeleton
    await driver.wait(until.elementLocated(By.css(".grid")), 8000);

    // Search for "react"
    const input = await driver.findElement(
      By.css("input[aria-label='Search']"),
    );
    await input.sendKeys("react");
    const btn = await driver.findElement(By.css("button[type='submit']"));
    await btn.click();

    // Expect URL contains search
    await driver.wait(async () => {
      const url = await driver.getCurrentUrl();
      return url.includes("/search");
    }, 8000);

    console.log("✅ Selenium E2E passed");
  } catch (e) {
    console.error("❌ Selenium E2E failed:", e);
    process.exitCode = 1;
  } finally {
    await driver.quit();
  }
})();
