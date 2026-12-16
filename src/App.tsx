/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppShell } from './components/AppShell';
import { ReminderModal } from './components/ReminderModal';
import { FocusFlowProvider, useFocusFlow } from './context/FocusFlowContext';
import { DashboardView } from './views/DashboardView';
import { FocusModeView } from './views/FocusModeView';
import { GoalsView } from './views/GoalsView';
import { ProfileView } from './views/ProfileView';
import { TimeInsightsView } from './views/TimeInsightsView';

const ActiveScreen: React.FC = () => {
  const { activeTab } = useFocusFlow();

  switch (activeTab) {
    case 'dashboard':
      return <DashboardView />;
    case 'insights':
      return <TimeInsightsView />;
    case 'focus':
      return <FocusModeView />;
    case 'goals':
      return <GoalsView />;
    case 'profile':
      return <ProfileView />;
  }
};

export default function App() {
  return (
    <FocusFlowProvider>
      <AppShell>
        <ActiveScreen />
      </AppShell>
      <ReminderModal />
    </FocusFlowProvider>
  );
}
