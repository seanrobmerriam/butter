// Finds components by name or by what they're for.

/** `DialogTrigger`, `dialog-trigger` and `<DialogTrigger>` all become `dialogtrigger`. */
const plain = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

/** The component with this name or title, else the one that exports a part with this name. */
export function findComponent(components, name) {
  const wanted = plain(name);
  return (
    components.find((c) => plain(c.slug) === wanted || plain(c.title) === wanted) ??
    components.find((c) => c.exports.some((part) => plain(part) === wanted))
  );
}

/** How many single-letter edits turn `a` into `b`. */
function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next.push(Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)));
    }
    row = next;
  }
  return row[b.length];
}

/** Titles of the components whose names look most like `name`, for "did you mean". */
export function closestTitles(components, name, count = 3) {
  const wanted = plain(name);
  const score = (c) =>
    Math.min(
      ...[c.title, ...c.exports].map((candidate) => {
        const other = plain(candidate);
        if (wanted.length > 2 && (other.includes(wanted) || wanted.includes(other))) return 0;
        return distance(wanted, other) / Math.max(wanted.length, other.length);
      }),
    );
  return components
    .map((c) => ({ title: c.title, score: score(c) }))
    .filter((c) => c.score <= 0.5)
    .sort((a, b) => a.score - b.score)
    .slice(0, count)
    .map((c) => c.title);
}

/** Components that mention any word of `query`, best match first. Words match from their start. */
export function searchComponents(components, query) {
  const words = query.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  if (!words.length) return components;
  const score = (c) => {
    // Names count more than summaries. `DialogTrigger` is split so "trigger" finds it.
    const names = `${c.title} ${c.exports.join(" ").replace(/([a-z])([A-Z])/g, "$1 $2")}`.toLowerCase();
    const text = `${c.description} ${c.category}`.toLowerCase();
    return words.reduce((sum, word) => {
      const start = new RegExp(`\\b${word}`);
      return sum + (start.test(names) ? 3 : 0) + (start.test(text) ? 1 : 0);
    }, 0);
  };
  return components
    .map((component) => ({ component, score: score(component) }))
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((match) => match.component);
}
