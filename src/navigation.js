export const navigateWithTransition = (event, to) => {
  if (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return false;
  }

  event.preventDefault();
  window.dispatchEvent(
    new CustomEvent("portfolio:navigate-with-transition", {
      detail: { to },
    })
  );
  return true;
};
