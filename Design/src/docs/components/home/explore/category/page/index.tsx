import React, { Suspense } from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Card, CardDescription, HyperLink } from 'design/components';

// Helper
import { mergeRefs } from 'design/helper';

// Copy
import { useCopy } from 'design/locales/use-copy';

// Paths
import { useDocsContext } from 'design/mdx/context';
import { Specimen } from 'design/mdx/specimen';

// Pages
import { PAGES, type Category } from 'design/component-pages';

// Constants
import { COMPONENTS_PATH as PATH } from 'design/docs/paths';

// Partials
import { useLive } from './use-live';

type Props = { category: Category; component: string };

const SPECIMEN = 'kicl--docs--specimen';

type Entry = {
  context: string;
  fills?: boolean;
  zoom?: 'far-out' | 'in' | 'out';
  Preview?: React.ElementType<{ playing: boolean }>;
};

const Page: React.FunctionComponent<Props> = ({ category, component }) => {
  const t = useCopy();
  const { parsePath } = useDocsContext();
  const pages: Record<string, Entry> = PAGES[category];
  const { context, fills, Preview, zoom } = pages[component];
  const { blur, focus, near, playing, shown } = useLive(component);

  return (
    <Card gap='normal' is='li' onBlur={blur} onFocus={focus}>
      <Specimen
        caption={
          <HyperLink to={parsePath(`${PATH}/${category}/${component}`)}>
            {t('component', { context })}
          </HyperLink>
        }
        className={classNames(`${SPECIMEN}--cell`, {
          [`${SPECIMEN}--fills`]: fills,
          [`${SPECIMEN}--zoom-${zoom}`]: zoom,
        })}
      >
        <div inert ref={mergeRefs(near.ref, shown.ref)}>
          {near.inView && Preview ? (
            <Suspense>
              <Preview playing={playing} />
            </Suspense>
          ) : null}
        </div>
      </Specimen>
      <CardDescription>{t('component_summary', { context })}</CardDescription>
    </Card>
  );
};

export { Page };
