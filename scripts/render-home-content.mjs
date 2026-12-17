import { readFileSync, writeFileSync } from "node:fs";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import AffirmationsGuide, { AFFIRMATIONS_SLUG } from "../src/components/AffirmationsGuide.js";
import { BEDTIME_SLUG, bedtimePost, BedtimeArticleBody } from "../src/components/BedtimeArticle.js";
import ParentGuide, { HOME_TITLE, HOME_DESCRIPTION } from "../src/components/landing/ParentGuide.js";

const output = new URL("../dist/index.html", import.meta.url);
let page = readFileSync(output, "utf8");
const escape = (value) => value.replace(/[&"<>]/g, (c) => ({ "&": "&amp;", '"': "&quot;", "<": "&lt;", ">": "&gt;" })[c]);
function replaceOnce(pattern, replacement) {
  const matches = page.match(new RegExp(pattern.source, "gi"));
  if (matches?.length !== 1) throw new Error("Unexpected homepage template: " + pattern);
  page = page.replace(pattern, () => replacement);
}

replaceOnce(/<title>[^<]*<\/title>/i, "<title>" + escape(HOME_TITLE) + "</title>");
for (const [attr, name, value] of [
  ["name", "title", HOME_TITLE], ["name", "description", HOME_DESCRIPTION],
  ["property", "og:title", HOME_TITLE], ["property", "og:description", HOME_DESCRIPTION],
  ["name", "twitter:title", HOME_TITLE], ["name", "twitter:description", HOME_DESCRIPTION],
]) {
  replaceOnce(new RegExp('<meta ' + attr + '="' + name + '"[^>]*>', 'i'),
    '<meta ' + attr + '="' + name + '" content="' + escape(value) + '" data-rh="true" />');
}
page = page.replace(/<meta name="keywords"[^>]*>\s*/i, "");
// React replaces this fallback when the app mounts. It uses the same visible
// ParentGuide component, with the same links, content and styling.
const fallback = renderToStaticMarkup(h("main", null,
  h("header", { className: "bg-purple-900 px-5 py-8 text-center text-white" },
    h("h1", { className: "text-3xl font-bold" }, "Daily Power Up"),
    h("p", { className: "mt-2 text-lg" }, "Positive affirmations app for kids")
  ), h(ParentGuide)
));
replaceOnce(/<div id="root"><\/div>/i, '<div id="root">' + fallback + '</div>');
writeFileSync(output, page);
console.log("Generated readable initial HTML for the Daily Power Up homepage.");

const bedtimeURL = new URL("../dist/blog/" + BEDTIME_SLUG + ".html", import.meta.url);
page = readFileSync(bedtimeURL, "utf8");
const bedtimeFallback = renderToStaticMarkup(
  h("main", { className: "bg-purple-50 px-5 py-10 text-gray-900" },
    h("article", { className: "mx-auto max-w-3xl rounded-3xl bg-white p-6 md:p-10" },
      h("a", { href: "/Blog", className: "text-blue-600 underline" }, "Back to blog"),
      h("h1", { className: "mt-4 text-3xl font-bold md:text-4xl" }, bedtimePost.title),
      h("p", { className: "my-4 text-lg text-gray-600" }, bedtimePost.subtitle),
      h(BedtimeArticleBody)
    )
  )
);
replaceOnce(/<div id="root"><\/div>/i, '<div id="root">' + bedtimeFallback + '</div>');
writeFileSync(bedtimeURL, page);
console.log("Generated readable initial HTML for the existing bedtime guide.");

const guideURL = new URL("../dist/blog/" + AFFIRMATIONS_SLUG + ".html", import.meta.url);
page = readFileSync(guideURL, "utf8");
replaceOnce(/<div id="root"><\/div>/i, '<div id="root">' + renderToStaticMarkup(h(AffirmationsGuide)) + '</div>');
writeFileSync(guideURL, page);
console.log("Generated readable initial HTML for the affirmation quick reference.");
