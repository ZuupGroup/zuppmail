/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import LandingPage from './components/LandingPage';
import AppShell from './components/AppShell';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (isAuthenticated) {
    return <AppShell onLogout={() => setIsAuthenticated(false)} />;
  }

  return <LandingPage onLogin={() => setIsAuthenticated(true)} />;
}


