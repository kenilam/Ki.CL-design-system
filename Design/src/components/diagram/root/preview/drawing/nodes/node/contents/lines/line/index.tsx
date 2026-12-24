import React from 'react';

// Constants
import { BASE } from 'design/components/diagram/constants';

// Styles
import './styles.scss';

type Props = { line: string };

const Line: React.FunctionComponent<Props> = ({ line }) => {
  return <span className={`${BASE}-line`}>{line}</span>;
};

export { Line };
