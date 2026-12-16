export function observeDailyLinkTitleLines() {
  return new ResizeObserver(entries => {
    for (const { target, contentRect } of entries) {
      if (!contentRect.height) continue;
      const lineHeight = Number.parseFloat(getComputedStyle(target).lineHeight);
      const titleLines = Math.min(2, Math.round(contentRect.height / lineHeight));
      (target.parentElement as HTMLElement).style.setProperty("--daily-summary-lines", String(3 - titleLines));
    }
  });
}
