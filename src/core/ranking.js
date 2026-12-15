export function sortAndLimit(items, limit) {
  return items
    .map((item, index) => ({ item, index }))
    .sort(
      (a, b) =>
        (b.item.match.score ?? -1) - (a.item.match.score ?? -1) ||
        a.index - b.index,
    )
    .slice(0, limit)
    .map((x) => x.item);
}
