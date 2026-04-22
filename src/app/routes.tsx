import { createBrowserRouter } from 'react-router';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { DistributorList } from './pages/DistributorList';
import { AlertsInbox } from './pages/AlertsInbox';
import { ActionQueue } from './pages/ActionQueue';
import { PerformanceTrends } from './pages/PerformanceTrends';
import { Settings } from './pages/Settings';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'distributors', Component: DistributorList },
      { path: 'alerts', Component: AlertsInbox },
      { path: 'actions', Component: ActionQueue },
      { path: 'trends', Component: PerformanceTrends },
      { path: 'settings', Component: Settings },
    ],
  },
]);
