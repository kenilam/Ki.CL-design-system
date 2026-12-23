import React from 'react';

// Pages
import { PAGES, type Category as CategoryName } from 'design/component-pages';

// Partials
import { Category } from './category';
import { ExploreProvider } from './context';

const Explore: React.FunctionComponent = () => {
  return (
    <ExploreProvider>
      {(Object.keys(PAGES) as CategoryName[]).map((category) => {
        return <Category category={category} key={category} />;
      })}
    </ExploreProvider>
  );
};

export { Explore };
