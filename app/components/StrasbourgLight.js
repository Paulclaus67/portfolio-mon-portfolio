"use client";

import { useEffect } from "react";

// Smooth in both directions. Each scene has its own travel distance, so opening
// a job description, rotating a phone or jumping to an anchor keeps the timing.
function ease(value) {
  const x = Math.max(0, Math.min(1, value));
  return x * x * (3 - 2 * x);
}

function setLevel(scene, name, level) {
  const value = level.toFixed(3);
  if (scene.style.getPropertyValue(name) !== value) scene.style.setProperty(name, value);
}

export default function StrasbourgLight() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(document.querySelectorAll("[data-light]"));
    let frame = 0;

    function paint() {
      frame = 0;
      const height = document.documentElement.clientHeight;
      const remaining = root.scrollHeight - height - window.scrollY;
      // Measure before writing styles to avoid repeated layouts while scrolling.
      const bounds = scenes.map(scene => scene.getBoundingClientRect());
      scenes.forEach((scene, i) => {
        const rect = bounds[i];
        const travel = Math.max(1, Math.min(height, rect.height));
        let light;
        switch (scene.dataset.light) {
          case "sunset":
            light = 1 - ease(-rect.top / (Math.max(1, rect.height) * .76));
            break;
          case "blue-hour":
            light = ease((height - rect.top) / (height * .65));
            break;
          case "sunrise": {
            // Light the sky first. Wait until the horizon (73%) is actually
            // visible before raising the sun, even with mobile footer credits.
            light = 1 - ease((remaining - travel * .06) / (travel * .91));
            const horizon = remaining + height - rect.top - rect.height * .73;
            setLevel(scene, "--rise", 1 - ease(remaining / Math.max(1, horizon)));
            break;
          }
          default:
            light = ease((height - rect.top - travel * .15) / (height * .52 + travel * .35));
        }
        setLevel(scene, "--light", light);
      });
    }

    function requestPaint() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    const layout = new ResizeObserver(requestPaint);
    function sync() {
      const enabled = root.dataset.theme === "dark" && root.dataset.still !== "true" && !reduced.matches;
      if (enabled) {
        window.addEventListener("scroll", requestPaint, { passive: true });
        window.addEventListener("resize", requestPaint);
        window.addEventListener("pageshow", requestPaint);
        layout.observe(document.body);
        requestPaint();
      } else {
        stop();
        scenes.forEach(scene => {
          scene.style.removeProperty("--light");
          scene.style.removeProperty("--rise");
        });
      }
    }
    function stop() {
      window.removeEventListener("scroll", requestPaint);
      window.removeEventListener("resize", requestPaint);
      window.removeEventListener("pageshow", requestPaint);
      layout.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
    }

    const preferences = new MutationObserver(sync);
    preferences.observe(root, { attributes: true, attributeFilter: ["data-theme", "data-still"] });
    reduced.addEventListener("change", sync);
    sync();
    return () => {
      stop();
      preferences.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, []);
  return null;
}
