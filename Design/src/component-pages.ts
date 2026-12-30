import { lazy } from 'react';

import { scripted } from 'design/mdx/specimen/scripted';

export const PAGES = {
  action: {
    button: {
      context: 'button',
      Content: lazy(() => {
        return import('design/components/button/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/button/docs/basic/preview'),
          import('design/components/button/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    'hyper-link': {
      context: 'hyper_link',
      Content: lazy(() => {
        return import('design/components/hyper-link/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/hyper-link/docs/basic/preview'),
          import('design/components/hyper-link/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
  },
  input: {
    input: {
      context: 'input',
      Content: lazy(() => {
        return import('design/components/input/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/input/docs/basic/preview'),
          import('design/components/input/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS, { typed: 'John Smith' });
      }),
    },
    'input-group': {
      context: 'input_group',
      Content: lazy(() => {
        return import('design/components/input-group/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/input-group/docs/basic/preview'),
          import('design/components/input-group/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    textarea: {
      context: 'textarea',
      Content: lazy(() => {
        return import('design/components/textarea/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/textarea/docs/basic/preview'),
          import('design/components/textarea/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS, { typed: 'See you at six.' });
      }),
      fills: true,
    },
    checkbox: {
      context: 'checkbox',
      Content: lazy(() => {
        return import('design/components/checkbox/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/checkbox/docs/basic/preview'),
          import('design/components/checkbox/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS, { presses: true });
      }),
    },
    'color-picker': {
      context: 'color_picker',
      Content: lazy(() => {
        return import('design/components/color-picker/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/color-picker/docs/basic/preview'),
          import('design/components/color-picker/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    'radio-group': {
      context: 'radio_group',
      Content: lazy(() => {
        return import('design/components/radio-group/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/radio-group/docs/basic/preview'),
          import('design/components/radio-group/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS, { presses: true });
      }),
    },
    switch: {
      context: 'switch',
      Content: lazy(() => {
        return import('design/components/switch/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/switch/docs/basic/preview'),
          import('design/components/switch/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS, { presses: true });
      }),
    },
    segmented: {
      context: 'segmented',
      Content: lazy(() => {
        return import('design/components/segmented/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/segmented/docs/toggle-between-views/preview'),
          import('design/components/segmented/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS, { presses: true });
      }),
    },
    select: {
      context: 'select',
      Content: lazy(() => {
        return import('design/components/select/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/select/docs/basic/preview'),
          import('design/components/select/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    combobox: {
      context: 'combobox',
      Content: lazy(() => {
        return import('design/components/combobox/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const { Preview } =
          await import('design/components/combobox/docs/basic/preview');

        return scripted(Preview);
      }),
    },
    'date-picker': {
      context: 'date_picker',
      Content: lazy(() => {
        return import('design/components/date-picker/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/date-picker/docs/basic/preview'),
          import('design/components/date-picker/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    calendar: {
      context: 'calendar',
      Content: lazy(() => {
        return import('design/components/calendar/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/calendar/docs/basic/preview'),
          import('design/components/calendar/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS, { presses: true });
      }),
      zoom: 'far-out',
    },
    form: {
      context: 'form',
      Content: lazy(() => {
        return import('design/components/form/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const { Preview } =
          await import('design/components/form/docs/basic/preview');

        return scripted(Preview);
      }),
      zoom: 'out',
    },
  },
  display: {
    text: {
      context: 'text',
      Content: lazy(() => {
        return import('design/components/text/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/text/docs/basic/preview'),
          import('design/components/text/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    heading: {
      context: 'heading',
      Content: lazy(() => {
        return import('design/components/heading/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/heading/docs/basic/preview'),
          import('design/components/heading/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    markdown: {
      context: 'markdown',
      Content: lazy(() => {
        return import('design/components/markdown/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const { Preview } =
          await import('design/components/markdown/docs/basic/preview');

        return scripted(Preview);
      }),
    },
    'code-block': {
      context: 'code_block',
      Content: lazy(() => {
        return import('design/components/code-block/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const { Preview } =
          await import('design/components/code-block/docs/basic/preview');

        return scripted(Preview);
      }),
    },
    badge: {
      context: 'badge',
      Content: lazy(() => {
        return import('design/components/badge/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/badge/docs/basic/preview'),
          import('design/components/badge/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    'count-badge': {
      context: 'count_badge',
      Content: lazy(() => {
        return import('design/components/count-badge/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/count-badge/docs/basic/preview'),
          import('design/components/count-badge/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    list: {
      context: 'list',
      Content: lazy(() => {
        return import('design/components/list/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/list/docs/basic/preview'),
          import('design/components/list/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    table: {
      context: 'table',
      Content: lazy(() => {
        return import('design/components/table/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const { Preview } =
          await import('design/components/table/docs/basic/preview');

        return scripted(Preview);
      }),
      zoom: 'out',
    },
    image: {
      context: 'image',
      Content: lazy(() => {
        return import('design/components/image/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/image/docs/basic/preview'),
          import('design/components/image/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    video: {
      context: 'video',
      Content: lazy(() => {
        return import('design/components/video/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/video/docs/basic/preview'),
          import('design/components/video/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    diagram: {
      context: 'diagram',
      Content: lazy(() => {
        return import('design/components/diagram/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const { Preview } =
          await import('design/components/diagram/docs/basic/preview');

        return scripted(Preview);
      }),
      zoom: 'far-out',
      fills: true,
    },
  },
  feedback: {
    spinner: {
      context: 'spinner',
      Content: lazy(() => {
        return import('design/components/spinner/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/spinner/docs/basic/preview'),
          import('design/components/spinner/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    skeleton: {
      context: 'skeleton',
      Content: lazy(() => {
        return import('design/components/skeleton/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const { Preview } =
          await import('design/components/skeleton/docs/basic/preview');

        return scripted(Preview);
      }),
    },
    status: {
      context: 'status',
      Content: lazy(() => {
        return import('design/components/status/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/status/docs/basic/preview'),
          import('design/components/status/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    notification: {
      context: 'notification',
      Content: lazy(() => {
        return import('design/components/notification/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/notification/docs/alone/preview'),
          import('design/components/notification/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    bubble: {
      context: 'bubble',
      Content: lazy(() => {
        return import('design/components/bubble/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/bubble/docs/a-conversation/preview'),
          import('design/components/bubble/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    'scroll-indicator': {
      context: 'scroll_indicator',
      Content: lazy(() => {
        return import('design/components/scroll-indicator/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const { Preview } =
          await import('design/components/scroll-indicator/docs/basic/preview');

        return scripted(Preview, {}, { scrolls: true });
      }),
      fills: true,
    },
  },
  surfaces: {
    card: {
      context: 'card',
      Content: lazy(() => {
        return import('design/components/card/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/card/docs/basic/preview'),
          import('design/components/card/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    dialog: {
      context: 'dialog',
      Content: lazy(() => {
        return import('design/components/dialog/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/dialog/docs/basic/preview'),
          import('design/components/dialog/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS, { opens: true });
      }),
      zoom: 'out',
    },
    sheet: {
      context: 'sheet',
      Content: lazy(() => {
        return import('design/components/sheet/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/sheet/docs/basic/preview'),
          import('design/components/sheet/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS, { opens: true });
      }),
    },
    popover: {
      context: 'popover',
      Content: lazy(() => {
        return import('design/components/popover/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/popover/docs/basic/preview'),
          import('design/components/popover/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS, { reopens: true });
      }),
    },
    details: {
      context: 'details',
      Content: lazy(() => {
        return import('design/components/details/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/details/docs/basic/preview'),
          import('design/components/details/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    frame: {
      context: 'frame',
      Content: lazy(() => {
        return import('design/components/frame/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const { Preview } =
          await import('design/components/frame/docs/alone/preview');

        return scripted(Preview);
      }),
      fills: true,
    },
  },
  navigation: {
    breadcrumb: {
      context: 'breadcrumb',
      Content: lazy(() => {
        return import('design/components/breadcrumb/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const { Preview } =
          await import('design/components/breadcrumb/docs/basic/preview');

        return scripted(Preview);
      }),
    },
    navigation: {
      context: 'navigation',
      Content: lazy(() => {
        return import('design/components/navigation/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/navigation/docs/basic/preview'),
          import('design/components/navigation/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    menu: {
      context: 'menu',
      Content: lazy(() => {
        return import('design/components/menu/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/menu/docs/basic/preview'),
          import('design/components/menu/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
    'page-indicator': {
      context: 'page_indicator',
      Content: lazy(() => {
        return import('design/components/page-indicator/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/page-indicator/docs/basic/preview'),
          import('design/components/page-indicator/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS);
      }),
    },
  },
  layout: {
    layout: {
      context: 'layout',
      Content: lazy(() => {
        return import('design/components/layout/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const { Preview } =
          await import('design/components/layout/docs/basic/preview');

        return scripted(Preview);
      }),
      zoom: 'out',
    },
    separator: {
      context: 'separator',
      Content: lazy(() => {
        return import('design/components/separator/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const { Preview } =
          await import('design/components/separator/docs/basic/preview');

        return scripted(Preview);
      }),
      zoom: 'out',
    },
  },
  motion: {
    animation: {
      context: 'animation',
      Content: lazy(() => {
        return import('design/components/animation/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/animation/docs/basic/preview'),
          import('design/components/animation/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS, { replays: true });
      }),
      zoom: 'out',
    },
    animated: {
      context: 'animated',
      Content: lazy(() => {
        return import('design/components/animated/text/docs/index.mdx');
      }),
      Preview: lazy(async () => {
        const [{ Preview }, { CONTROLS }] = await Promise.all([
          import('design/components/animated/text/docs/basic/preview'),
          import('design/components/animated/text/docs/controls'),
        ]);

        return scripted(Preview, CONTROLS, { replays: true });
      }),
      parts: {
        text: {
          context: 'animated_text',
          Content: lazy(() => {
            return import('design/components/animated/text/docs/index.mdx');
          }),
        },
        heading: {
          context: 'animated_heading',
          Content: lazy(() => {
            return import('design/components/animated/heading/docs/index.mdx');
          }),
        },
      },
    },
  },
} as const;

export type Category = keyof typeof PAGES;
export type Component = {
  [C in Category]: (typeof PAGES)[C][keyof (typeof PAGES)[C]];
}[Category];
