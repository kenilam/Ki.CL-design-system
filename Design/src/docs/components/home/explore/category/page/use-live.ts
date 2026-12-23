// Hooks
import { useInView } from 'design/hooks';

// Partials
import { useExploreContext } from 'design/docs/components/home/explore/context';

const useLive = (component: string) => {
  const { focused, setFocused } = useExploreContext();
  const near = useInView<HTMLDivElement>({ once: true, rootMargin: '50%' });
  const shown = useInView<HTMLDivElement>();

  const focus = () => {
    setFocused(component);
  };

  const blur = () => {
    setFocused(undefined);
  };

  return {
    blur,
    focus,
    near,
    playing: shown.inView && (focused ?? component) === component,
    shown,
  };
};

export { useLive };
