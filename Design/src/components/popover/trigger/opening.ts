// Whether a popover is opening in this task. A popover that opens moves the
// focus to its `autofocus` element in the same task as its `beforetoggle`,
// often onto triggers it renders just then, which subscribe too late to hear
// the event themselves. Browsers can match that focus as `:focus-visible`,
// Chrome on a page nobody has clicked yet and Safari always, but it isn't the
// keyboard.
let opening = false;
let watchers = 0;

const opens = (event: Event) => {
  if ((event as ToggleEvent).newState !== 'open') {
    return;
  }

  opening = true;
  setTimeout(() => {
    opening = false;
  }, 0);
};

const watchOpening = () => {
  if (!watchers) {
    document.addEventListener('beforetoggle', opens, true);
  }

  watchers += 1;

  return () => {
    watchers -= 1;

    if (!watchers) {
      document.removeEventListener('beforetoggle', opens, true);
    }
  };
};

const isOpening = () => {
  return opening;
};

export { isOpening, watchOpening };
