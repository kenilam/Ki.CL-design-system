import React, { createContext, useContext } from 'react';

// Partials
import { useFocused } from './use-focused';

const Context = createContext<ReturnType<typeof useFocused> | null>(null);

const ExploreProvider: React.FunctionComponent<React.PropsWithChildren> = ({
  children,
}) => {
  return <Context.Provider value={useFocused()}>{children}</Context.Provider>;
};

const useExploreContext = () => {
  const explore = useContext(Context);

  if (!explore) {
    throw new Error('useExploreContext needs an ExploreProvider around it.');
  }

  return explore;
};

export { ExploreProvider, useExploreContext };
