// Partials
import {
  type ControlsSpec,
  type Values,
  controlOf,
} from 'design/mdx/preview/spec';

// `modal` would cover the whole page, `open` is held through the other steps,
// and `is` changes the element, not the look.
const SKIPPED = ['is', 'modal', 'open'];

const choicesOf = (spec: ControlsSpec): Values[] => {
  const opened: Values = 'open' in spec ? { open: true } : {};

  const options = Object.entries(spec).flatMap(([name, entry]) => {
    const control = controlOf(entry);
    const options =
      control.options === 'boolean'
        ? [!control.default]
        : control.options.filter((option) => {
            return option !== control.default;
          });

    return SKIPPED.includes(name)
      ? []
      : options.map((option) => {
          return { ...opened, ...control.when, [name]: option };
        });
  });

  return 'open' in spec ? [opened, ...options] : options;
};

export { choicesOf };
