export const STATES = {
  focus: 'kicl--docs--specimen--focus',
  hover: 'kicl--docs--specimen--hover',
} as const;

export type State = keyof typeof STATES | 'open' | 'press';

const PSEUDO = /:(hover|focus-visible|focus-within|focus)(?![\w-])/g;

const CLASSES: Record<string, string> = {
  hover: `.${STATES.hover}`,
  focus: `.${STATES.focus}`,
  'focus-visible': `.${STATES.focus}`,
  'focus-within': `:has(.${STATES.focus})`,
};

const seen = new WeakSet<CSSStyleSheet>();

const mirror = (owner: CSSStyleSheet | CSSGroupingRule) => {
  [...owner.cssRules].reverse().forEach((rule, reversed) => {
    const index = owner.cssRules.length - 1 - reversed;

    if (rule instanceof CSSGroupingRule) {
      mirror(rule);

      return;
    }

    if (
      !(rule instanceof CSSStyleRule) ||
      rule.selectorText.search(PSEUDO) < 0
    ) {
      return;
    }

    const selector = rule.selectorText.replace(PSEUDO, (_, name: string) => {
      return CLASSES[name];
    });

    try {
      owner.insertRule(`${selector} { ${rule.style.cssText} }`, index + 1);
    } catch {
      // A selector that is no longer valid, such as one `:has()` in another.
    }
  });
};

/**
 * Copies every hover and focus rule on the page to one a class answers to,
 * since a script cannot put a pointer or the focus on an example.
 */
export const mirrorStates = () => {
  [...document.styleSheets].forEach((sheet) => {
    if (seen.has(sheet)) {
      return;
    }

    seen.add(sheet);

    try {
      mirror(sheet);
    } catch {
      // A sheet from another origin keeps its rules to itself.
    }
  });
};
