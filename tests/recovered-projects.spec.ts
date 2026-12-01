import { expect, test } from "@playwright/test";
import { recoveredProjects } from "../src/config/recovered-projects";

for (const project of recoveredProjects) {
  test(`${project.title}: page, media, and responsive layout`, async ({ page }) => {
    const response = await page.goto(`/projects/${project.slug}/`, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: project.title, exact: true })).toBeVisible();
    const images = page.locator("main button img");
    await expect(images.first()).toBeVisible();
    const gallery = await images.evaluateAll((items) => items.map((image) => ({
      source: image.getAttribute("src"),
      buttonLabel: image.closest("button")?.getAttribute("aria-label"),
    })));
    expect(gallery.length).toBeGreaterThan(0);
    for (const image of gallery) {
      expect(image.source).toBeTruthy();
      // Validate the accessible control name from a stable DOM snapshot.
      expect(image.buttonLabel).toMatch(/^Expand image: \S+/);
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    await expect(page.getByRole("link", { name: /back to projects/i })).toHaveAttribute("href", /^\/projects\/?#project-/);
  });
}

test("project index discovers and opens the recovered work", async ({ page }) => {
  // This journey renders the index, a case study, and the index again.
  test.setTimeout(90_000);
  await page.goto("/projects/", { waitUntil: "domcontentloaded" });
  const collection = page.getByTestId("project-catalog");
  await expect(collection.locator("a")).toHaveCount(16);
  for (const [index,slug] of ["rtx-drone-integration","isame-camera-integration","scout-autonomous-platform"].entries()) await expect(collection.locator("a").nth(index)).toHaveAttribute("href", `/projects/${slug}/`);
  await expect(collection).toBeVisible();
  for (const project of recoveredProjects) {
    await expect(collection.locator(`a[href='/projects/${project.slug}'], a[href='/projects/${project.slug}/']`).first()).toBeVisible();
  }
  const isame = collection.locator("a[href='/projects/isame-camera-integration'], a[href='/projects/isame-camera-integration/']").filter({ visible: true }).first();
  await isame.scrollIntoViewIfNeeded();
  await Promise.all([page.waitForURL(/\/projects\/isame-camera-integration\/?$/, { waitUntil: "domcontentloaded" }), isame.click()]);
  await expect(page.getByRole("heading", { level: 1, name: "ISAME Motion Systems and Enclosure" })).toBeVisible();
  const backToProjects = page.getByRole("link", { name: /back to projects/i });
  await expect(backToProjects).toHaveAttribute("href", "/projects/#project-isame-camera-integration");
  await Promise.all([
    page.waitForURL(/\/projects\/?#project-isame-camera-integration$/, { waitUntil: "domcontentloaded" }),
    backToProjects.click({ noWaitAfter: true }),
  ]);
  await expect(page.getByRole("heading", { name: "All projects", level: 1 })).toBeVisible();
});

test("ISAME foregrounds motion systems, enclosure, and analysis evidence", async ({ page }) => {
  await page.goto("/projects/isame-camera-integration/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1, name: "ISAME Motion Systems and Enclosure" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Rails, screws, and motors all have to fit around the stage." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The enclosure has to work with the machine inside it." })).toBeAttached();
  await expect(page.getByRole("heading", { name: "The print head brings the moving pieces together." })).toBeAttached();
  await expect(page.getByRole("heading", { name: "I used simulations to look at heat and structure." })).toBeAttached();
  await expect(page.locator("#motion-systems figure button img")).toHaveCount(2);
  await expect(page.locator("#analysis-evidence figure button img")).toHaveCount(3);
  await expect(page.locator("nav[aria-label='Project sections'] a[href='#enclosure-structure']")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Project sections" })).toHaveCSS("position", "sticky");
  await expect(page.getByRole("link", { name: "All projects" })).toHaveAttribute("href", "/projects/");
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toHaveCount(0);
});

test("Clicky resolves to Nudge",async({page})=>{await page.goto('/projects/engineering-clicky/');await expect(page).toHaveURL(/nudge-desktop-companion\/?$/);});
test("homepage leads with RTX AVC and ISAME",async({page})=>{await page.goto('/');const cards=page.locator('#projects-preview .project-card');await expect(cards).toHaveCount(2);for(const [i,slug] of ['rtx-drone-integration','isame-camera-integration'].entries()) await expect(cards.nth(i)).toHaveAttribute('href',`/projects/${slug}/`);});

test("flagship images open at original resolution for interview inspection", async ({ page }) => {
  await page.goto("/projects/rtx-drone-integration/", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: /expand image: isometric cad view of the rtx avc quadrotor platform/i }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("img")).toHaveAttribute("alt", /RTX AVC quadrotor platform/);
  await expect(dialog.locator("img")).toHaveAttribute("src", "/projects/flagships/originals/rtx-platform-r31.webp");
  const zoomButton = dialog.getByRole("button", { name: "100%" });
  const zoomBounds = await zoomButton.boundingBox();
  expect(zoomBounds).not.toBeNull();
  await page.mouse.click(zoomBounds!.x + zoomBounds!.width / 2, zoomBounds!.y + zoomBounds!.height / 2);
  await expect(dialog.getByRole("button", { name: "Fit image" })).toBeVisible();
  await expect(dialog.locator("img")).toHaveClass(/max-w-none/);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});
