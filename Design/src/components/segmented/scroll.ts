type Props = {
  label?: Element | null;
  row?: Element | null;
};

/**
 * Brings a label into view by scrolling its row sideways. `scrollIntoView` also
 * scrolled the page whenever the control wasn't fully on screen.
 */
const to = ({ label, row }: Props) => {
  if (!label || !row) {
    return;
  }

  const item = label.getBoundingClientRect();
  const view = row.getBoundingClientRect();
  const left =
    Math.min(item.left - view.left, 0) + Math.max(item.right - view.right, 0);

  if (left === 0) {
    return;
  }

  row.scrollBy({ left });
};

export { to };
