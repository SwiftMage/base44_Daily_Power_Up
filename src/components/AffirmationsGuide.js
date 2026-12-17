import { createElement as h } from "react";

export const AFFIRMATIONS_SLUG = "positive-affirmations-for-kids";
export const AFFIRMATIONS_ROUTE = "/blog/" + AFFIRMATIONS_SLUG;
export const AFFIRMATIONS_TITLE = "20 Positive Affirmations for Kids, Organized by Situation";
export const AFFIRMATIONS_DESCRIPTION = "Find 20 short affirmations for kids to try after mistakes, when frustrated, or before something new. Read them together or download a free one-page printable.";
export const AFFIRMATIONS_PRINTABLE = "/printables/20-positive-affirmations-for-kids.pdf";

export const groups = [
  [
    "After a mistake",
    [
      "I can try a different way.",
      "Everyone makes mistakes. It's no big deal.",
      "I can take my time and fix my mistake.",
      "Mistakes help me learn and grow."
    ]
  ],
  [
    "When trying something new",
    [
      "I can start with one small step.",
      "It's okay to be new at this.",
      "I can ask someone to show me.",
      "I can try, even if I feel nervous."
    ]
  ],
  [
    "When I feel frustrated",
    [
      "I can pause before I try again.",
      "I can take a break and come back.",
      "I can say what I need.",
      "I don't have to do it all at once."
    ]
  ],
  [
    "When I feel left out",
    [
      "I can tell someone how I feel.",
      "I can ask if I can join.",
      "I can look for someone kind to play with.",
      "I matter, even on a lonely day."
    ]
  ],
  [
    "When I don't feel confident",
    [
      "I can be proud of the effort I made.",
      "I don't have to be the best to have fun.",
      "I can notice one thing I did well.",
      "I can speak to myself like a friend."
    ]
  ]
];

const linkClass = "text-purple-800 font-semibold underline underline-offset-4";

export default function AffirmationsGuide() {
  return h("main", { className: "bg-purple-50 px-5 py-10 text-gray-900 sm:py-16" },
    h("article", { className: "mx-auto max-w-4xl rounded-3xl bg-white p-6 shadow-sm sm:p-10" },
      h("a", { href: "/Blog", className: linkClass }, "Back to blog"),
      h("p", { className: "mb-2 mt-6 text-sm font-bold uppercase tracking-wider text-purple-800" }, "Daily Power Up • A quick reference for parents"),
      h("h1", { className: "mb-4 text-3xl font-bold leading-tight sm:text-5xl" }, AFFIRMATIONS_TITLE),
      h("p", { className: "mb-4 text-lg leading-relaxed" }, "Pick one phrase that fits what your child is dealing with right now. You can say it together, let them listen, or ask how they'd say it in their own words."),
      h("p", { className: "mb-8" }, h("a", { href: AFFIRMATIONS_PRINTABLE, className: linkClass }, "Download the free one-page printable (PDF)")),
      h("div", { className: "grid gap-4 sm:grid-cols-2" }, ...groups.map(([heading, phrases]) =>
        h("section", { key: heading, className: "rounded-2xl border border-purple-100 bg-purple-50 p-5" },
          h("h2", { className: "mb-3 text-xl font-bold" }, heading),
          h("ul", { className: "list-disc space-y-2 pl-5 leading-relaxed" }, ...phrases.map((phrase) => h("li", { key: phrase }, phrase)))
        )
      )),
      h("section", { className: "mt-8" },
        h("h2", { className: "mb-3 text-2xl font-bold" }, "How to use these without making it another chore"),
        h("p", { className: "mb-4 leading-relaxed" }, "Try it during a moment you already share, like buckling up or putting away school things. If your child is upset, start by listening. You might say, “That was disappointing,” and come back to the phrase later. If a line feels too big, make it smaller: “I can try one step” may feel easier to say than “I can do anything.”"),
        h("p", { className: "leading-relaxed" }, "For a wind-down routine, see our ", h("a", { href: "/blog/bedtime-affirmations-calmer-nights-confident-kids", className: linkClass }, "bedtime affirmations guide"),
          ". If your child likes hearing the words first, ", h("a", { href: "https://apps.apple.com/us/app/daily-affirmations-power-up/id6744414135", className: linkClass }, "Daily Power Up on the App Store"), " has a Listen & Repeat mode.")
      )
    )
  );
}
