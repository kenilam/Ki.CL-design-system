import { useEffect, useEffectEvent } from 'react';

// Constants
import { CLASS_NAME, INTERESTED } from 'design/components/popover/constants';

// Context
import {
  usePopoverIds,
  usePopoverInterest,
  usePopoverOpen,
  usePopoverParts,
} from 'design/components/popover/context';

// Partials
import { isOpening, watchOpening } from './opening';

// The defaults of `interest-delay-start` and `interest-delay-end`.
const DELAY = { end: 250, start: 500 };

/**
 * Shows the hint on hover and keyboard focus, and keeps it while the pointer
 * is over the hint. A trigger that only has a hint keeps it while it's focused
 * or after it's pressed, until the press or focus moves elsewhere, Escape, or a
 * scroll that moves the trigger. A trigger that opens a panel doesn't keep it,
 * so the hint doesn't return when the panel closes. Another hint opening
 * closes it, as the browser does for `popover="hint"`. A hint opened with
 * `open` closes with it: `true` on any of these, a number only on those that
 * aren't lost interest, which restarts its count instead. The focused
 * trigger's hint wins over one opened with `open`: that one never closes it,
 * and closes itself if it opens while it shows.
 */
const useInterest = (trigger: HTMLElement | null) => {
  const { id } = usePopoverIds();
  const { content, hint } = usePopoverParts();
  const { setInterested } = usePopoverInterest();
  const { delay, open, setOpen } = usePopoverOpen();
  const closes = useEffectEvent((lost: boolean) => {
    return !content && open && (delay === null || !lost);
  });
  const close = useEffectEvent(() => {
    setOpen(false);
  });

  useEffect(() => {
    const tip = document.getElementById(`${id}__hint`);

    if (!trigger || !hint || !tip) {
      return;
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    let pinned = false;

    // Whether it closes is decided now: a press that dismisses it can also
    // be the one that opens it, which its owner does before the timer runs.
    const later = (interested: boolean, wait: number, lost = true) => {
      const closing = !interested && closes(lost);

      clearTimeout(timer);
      timer = setTimeout(() => {
        setInterested(interested);

        if (closing) {
          close();
        }
      }, wait);
    };

    const held = () => {
      return pinned || trigger.matches(':focus-within');
    };

    const enter = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') {
        later(true, DELAY.start);
      }
    };

    const leave = () => {
      if (!held()) {
        later(false, DELAY.end);
      }
    };

    const stay = () => {
      clearTimeout(timer);
    };

    // Keyboard focus only: a script that moves focus, as a sheet does when it
    // opens, isn't interest.
    const focus = () => {
      if (!isOpening() && trigger.matches(':focus-visible')) {
        later(true, content ? DELAY.start : 0);
      }
    };

    const blur = () => {
      pinned = false;
      later(false, DELAY.end);
    };

    const press = () => {
      pinned = !content;
      later(!content, 0);
    };

    const outside = (event: PointerEvent) => {
      const target = event.target as Node;

      if (trigger.contains(target) || tip.contains(target)) {
        return;
      }

      pinned = false;
      later(false, 0, false);
    };

    // Scrolling the page, or a part the trigger is in, moves the trigger away
    // from its hint.
    const scroll = (event: Event) => {
      if (!(event.target as Node | null)?.contains(trigger)) {
        return;
      }

      pinned = false;
      later(false, 0, false);
    };

    // Escape closes an open hint first. Marked as handled, so the sheet or
    // dialog behind it stays open.
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !tip.matches(':popover-open')) {
        return;
      }

      event.preventDefault();
      pinned = false;
      later(false, 0, false);
    };

    // Whether the focused trigger's hint shows because the visitor asked.
    const focusedShows = () => {
      const focused = document.activeElement?.id;
      const shown = focused?.endsWith('__trigger')
        ? document.getElementById(focused.replace(/__trigger$/, '__hint'))
        : null;

      return !!shown?.matches(`.${INTERESTED}:popover-open`);
    };

    const other = (event: Event) => {
      const target = event.target as HTMLElement;

      if (
        (event as ToggleEvent).newState !== 'open' ||
        !target.classList.contains(`${CLASS_NAME}__hint`)
      ) {
        return;
      }

      const owned = !target.classList.contains(INTERESTED);
      const closes =
        target === tip
          ? owned && focusedShows()
          : !(owned && trigger.matches(':focus-within'));

      if (!closes) {
        return;
      }

      pinned = false;
      later(false, 0, false);
    };

    const unwatch = watchOpening();

    trigger.addEventListener('pointerenter', enter);
    trigger.addEventListener('pointerleave', leave);
    trigger.addEventListener('focusin', focus);
    trigger.addEventListener('focusout', blur);
    trigger.addEventListener('pointerdown', press);
    tip.addEventListener('pointerenter', stay);
    tip.addEventListener('pointerleave', leave);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape, true);
    document.addEventListener('toggle', other, true);
    document.addEventListener('scroll', scroll, {
      capture: true,
      passive: true,
    });

    return () => {
      clearTimeout(timer);
      unwatch();
      trigger.removeEventListener('pointerenter', enter);
      trigger.removeEventListener('pointerleave', leave);
      trigger.removeEventListener('focusin', focus);
      trigger.removeEventListener('focusout', blur);
      trigger.removeEventListener('pointerdown', press);
      tip.removeEventListener('pointerenter', stay);
      tip.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape, true);
      document.removeEventListener('toggle', other, true);
      document.removeEventListener('scroll', scroll, { capture: true });
    };
  }, [content, hint, id, setInterested, trigger]);
};

export { useInterest };
