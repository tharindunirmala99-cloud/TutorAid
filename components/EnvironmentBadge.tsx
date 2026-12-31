import React from 'react';
import { APP_ENV, isTestEnvironment } from '../utils/environment';

const EnvironmentBadge: React.FC = () => {
  if (!isTestEnvironment) return null;

  return (
    <div
      className="fixed bottom-4 left-4 z-50 pointer-events-none rounded-lg bg-text-dark text-text-light px-3 py-2 text-sm font-bold shadow-lg"
    >
      {APP_ENV.toUpperCase()} site: forms are not sent
    </div>
  );
};

export default EnvironmentBadge;
