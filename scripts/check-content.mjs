import { readFileSync } from "node:fs";

const index = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const privacy = readFileSync(new URL("../privacy.html", import.meta.url), "utf8");
const config = readFileSync(new URL("../src/site-config.js", import.meta.url), "utf8");

const errors = [];

function mustInclude(label, haystack, needle) {
  if (!haystack.includes(needle)) errors.push(`${label} is missing: ${needle}`);
}

function mustExclude(label, haystack, needle) {
  if (haystack.includes(needle)) errors.push(`${label} must not include: ${needle}`);
}

mustInclude("home", index, "For entertainment purposes only.");
mustInclude("home", index, "$5.99");
mustInclude("home", index, "One-Time Purchase — No Subscription");
mustInclude("home", index, "Coming Soon on Google Play");
mustInclude("home", index, "ghoststuffguy@gmail.com");
mustInclude("home", index, "Ghost Stuff Guy");
mustInclude("home", index, "Brian Leatherman");
mustInclude("home", index, "/images/ghost-stuff-guy.png");
mustExclude("home", index, "Keith");
mustExclude("privacy", privacy, "Keith");
mustInclude("home", index, "Ask Mode");
mustInclude("home", index, "Live EVP");
mustInclude("home", index, "EMF Meter");
mustInclude("home", index, "Motion Alarm");
mustInclude("home", index, "SLS Camera");
mustInclude("home", index, "Field-Ready Audio");
mustInclude("home", index, "/images/icon-512.png");
mustInclude("home", index, "/images/feature-1024x500.png");
mustInclude("home", index, "/images/shot-1-main.png");
mustInclude("home", index, "/images/shot-2-theater.png");
mustInclude("home", index, "/images/shot-3-vibration.png");
mustInclude("home", index, "/images/shot-4-evp.png");
mustInclude("home", index, 'href="/privacy"');
mustInclude("config", config, 'export const GOOGLE_PLAY_URL = "";');

for (const phrase of [
  "Spirit Words",
  "Words tab",
  "one to three words",
  "Use my location",
  "generates words",
  "picks words",
  "human voice from a spirit",
  "spirit voice",
]) {
  mustExclude("home", index, phrase);
}

mustInclude("privacy", privacy, "Effective date: December 29, 2026");
mustInclude("privacy", privacy, "Brian L in Gettysburg, Pennsylvania, USA.");
mustInclude("privacy", privacy, "Thanavox is for entertainment purposes only.");
mustInclude("privacy", privacy, "For entertainment purposes only.");
mustInclude("privacy", privacy, "Ghoststuffguy@gmail.com");
mustInclude("privacy", privacy, "https://policies.google.com/privacy");
mustInclude("privacy", privacy, "https://osmfoundation.org/wiki/Privacy_Policy");
mustInclude("privacy", privacy, "https://foundation.wikimedia.org/wiki/Privacy_policy");
mustInclude("privacy", privacy, 'href="/privacy"');

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log("content check passed");
