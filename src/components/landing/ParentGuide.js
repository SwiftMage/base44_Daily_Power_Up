import { createElement as h } from "react";

export const APP_STORE_URL = "https://apps.apple.com/us/app/daily-affirmations-power-up/id6744414135";
export const HOME_TITLE = "Positive Affirmations App for Kids | Daily Power Up";
export const HOME_DESCRIPTION = "Daily Power Up is an affirmation app for kids on iPhone and iPad. Listen and repeat, make playlists, and earn stars as part of a daily routine.";

const examples = [
  ["Before school", "I can take one small step."],
  ["When something is hard", "I can ask for help and try again."],
  ["At bedtime", "I can rest now and try again tomorrow."],
];

export default function ParentGuide() {
  const linkClass = "font-semibold text-purple-800 underline underline-offset-4";
  return h("section", { id: "affirmations-for-kids", "aria-labelledby": "affirmations-title", className: "bg-purple-50 px-5 py-12 text-gray-900 sm:py-16" },
    h("div", { className: "mx-auto max-w-4xl" },
      h("h2", { id: "affirmations-title", className: "mb-4 text-3xl font-bold md:text-4xl" }, "Positive affirmations for kids, one small moment at a time"),
      h("p", { className: "mb-6 text-lg leading-relaxed" }, "Daily Power Up is a positive affirmations app for kids on iPhone and iPad. In Listen & Repeat, kids hear each affirmation as the words light up on screen. Families can create separate profiles and playlists, and kids earn stars for completing affirmations and level up to unlock rewards."),
      h("h3", { className: "mb-3 text-xl font-bold" }, "Three affirmations to try together"),
      h("ul", { className: "mb-5 grid gap-3 sm:grid-cols-3" }, ...examples.map(([label, line]) =>
        h("li", { key: label, className: "rounded-xl bg-white p-4" }, h("strong", { className: "block" }, label), h("span", null, line))
      )),
      h("p", { className: "mb-5 leading-relaxed" }, "Let your child pick a phrase that feels right. Say it together once, or let them listen if they don't feel like repeating it."),
      h("p", { className: "flex flex-wrap gap-x-6 gap-y-3" },
        h("a", { className: linkClass, href: APP_STORE_URL }, "Get Daily Power Up on the App Store"),
        h("a", { className: linkClass, href: "/blog/bedtime-affirmations-calmer-nights-confident-kids" }, "Read the bedtime affirmations guide"),
        h("a", { className: linkClass, href: "/Blog" }, "See more parent guides")
      )
    )
  );
}
