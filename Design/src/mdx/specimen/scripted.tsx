import React from 'react';

// Partials
import type { ControlsSpec } from 'design/mdx/preview/spec';
import { useForcedState } from './use-forced-state';
import type { Script } from './steps';
import { useScript } from './use-script';
import { useScrolled } from './use-scrolled';

type Options = Script & {
  /** Mounts the example again at each step, for one that animates as it mounts. */
  replays?: boolean;
  /** Scrolls the example's scrolling area from top to bottom. */
  scrolls?: boolean;
};

type Props = { playing: boolean };

const TYPING = { onChange: () => {} };

/** An example that plays through its page's controls by itself. */
const scripted = (
  Preview: React.ElementType,
  spec: ControlsSpec = {},
  { replays, scrolls = false, ...script }: Options = {}
) => {
  const Scripted: React.FunctionComponent<Props> = ({ playing }) => {
    const { index, props, state } = useScript(spec, playing, script);
    const ref = useForcedState(state, index);

    useScrolled(ref, scrolls, playing);

    return (
      <div className='kicl-display-contents' ref={ref}>
        <Preview
          key={replays ? index : undefined}
          {...props}
          {...(script.typed ? TYPING : null)}
        />
      </div>
    );
  };

  return { default: Scripted };
};

export { scripted };
