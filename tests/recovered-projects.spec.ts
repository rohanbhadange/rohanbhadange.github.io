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

test("cycloidal actuator shows its Desmos motion clip with accessible playback", async ({ page }) => {
  await page.goto("/projects/cycloidal-actuator/", { waitUntil: "domcontentloaded" });
  const motion = page.locator("#profile-motion");
  await expect(motion.getByRole("heading", { name: "Watch the profile move." })).toBeVisible();
  const video = motion.getByLabel("Desmos animation showing cycloidal tooth profiles moving around a ring of pins");
  await expect(video).toHaveAttribute("controls", "");
  await expect(video).toHaveAttribute("preload", "none");
  await expect(video).toHaveAttribute("poster", "/media/projects/cycloidal-actuator/cycloidal-motion-poster.jpg");
  await expect(video.locator("source")).toHaveAttribute("src", "/media/projects/cycloidal-actuator/cycloidal-motion.mp4");
  await expect(motion.getByText(/profile motion around the pin ring/i)).toBeVisible();
  const playback = await video.evaluate(async (element) => {
    const clip = element as HTMLVideoElement;
    clip.muted = true;
    clip.load();
    await new Promise<void>((resolve, reject) => {
      const timer = window.setTimeout(() => reject(new Error("Video metadata did not load")), 15_000);
      clip.addEventListener("loadedmetadata", () => { window.clearTimeout(timer); resolve(); }, { once: true });
      clip.addEventListener("error", () => { window.clearTimeout(timer); reject(new Error("Video failed to load")); }, { once: true });
    });
    await clip.play();
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    clip.pause();
    return { duration: clip.duration, width: clip.videoWidth, height: clip.videoHeight, currentTime: clip.currentTime };
  });
  expect(playback.duration).toBeGreaterThan(25);
  expect(playback.width).toBeGreaterThanOrEqual(1600);
  expect(playback.height).toBe(584);
  expect(playback.currentTime).toBeGreaterThan(0);
});

test("project index discovers and opens the recovered work", async ({ page }) => {
  // This journey renders the index, a case study, and the index again.
  test.setTimeout(90_000);
  await page.goto("/projects/", { waitUntil: "domcontentloaded" });
  const collection = page.getByTestId("project-catalog");
  await expect(collection.locator("a")).toHaveCount(16);
  for (const [index,slug] of ["rtx-drone-integration","isame-camera-integration","scout-autonomous-platform"].entries()) await expect(collection.locator("a").nth(index)).toHaveAttribute("href", `/projects/${slug}/`);
  await expect(collection).toBeVisible();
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
  await expect(page.getByRole("heading", { name: "Build the enclosure around the motion hardware." })).toBeAttached();
  await expect(page.getByRole("heading", { name: "Bring the head and motion hardware together." })).toBeAttached();
  await expect(page.getByRole("heading", { name: "Heat and structure in the design review." })).toBeAttached();
  await expect(page.locator("#motion-systems figure button img")).toHaveCount(2);
  await expect(page.locator("#analysis-evidence figure button img")).toHaveCount(3);
  await expect(page.locator("nav[aria-label='Project sections'] a[href='#enclosure-structure']")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Project sections" })).toHaveCSS("position", "sticky");
  await expect(page.getByRole("link", { name: "All projects" })).toHaveAttribute("href", "/projects/");
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toHaveCount(0);
});

test("Clicky resolves to Nudge",async({page})=>{await page.goto('/projects/engineering-clicky/');await expect(page).toHaveURL(/nudge-desktop-companion\/?$/);});
test("homepage features the three highlighted projects",async({page})=>{await page.goto('/');const cards=page.locator('#projects-preview .project-card');await expect(cards).toHaveCount(3);for(const [i,slug] of ['rtx-drone-integration','isame-camera-integration','scout-autonomous-platform'].entries()) await expect(cards.nth(i)).toHaveAttribute('href',`/projects/${slug}/`);});

test("Nudge buddy follows pointer movement inside its product preview", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "The demo cursor follows a mouse; touch layouts are checked for overflow above.");
  await page.goto("/projects/nudge-desktop-companion/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toHaveCount(0);
  const preview = page.locator("[aria-label^='Interactive Nudge preview']");
  await preview.scrollIntoViewIfNeeded();
  const bounds = await preview.boundingBox();
  expect(bounds).not.toBeNull();
  await page.mouse.move(bounds!.x + 80, bounds!.y + 80);
  const buddy = page.locator(".nudge-cursor-buddy");
  await expect(buddy).toBeVisible();
  const firstLeft = await buddy.evaluate((element) => Number.parseFloat((element as HTMLElement).style.left));
  await page.mouse.move(bounds!.x + 220, bounds!.y + 150);
  await page.waitForTimeout(100);
  const secondLeft = await buddy.evaluate((element) => Number.parseFloat((element as HTMLElement).style.left));
  expect(secondLeft).toBeGreaterThan(firstLeft + 50);
  await page.mouse.move(bounds!.x + bounds!.width + 10, bounds!.y + 80);
  await expect(buddy).toHaveCount(0);
});

test("arXiv preview switches modes and reveals labeled example copy", async ({ page }) => {
  await page.goto("/projects/arxiv-expert/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toHaveCount(0);
  const experiment = page.getByRole("button", { name: "Experiment Designer" });
  await experiment.click();
  await expect(experiment).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Example" }).click();
  await expect(page.getByText(/Example prompt: Use these papers to frame an experiment/)).toBeVisible();
});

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
