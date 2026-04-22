import { Outlet } from 'react-router';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-[#F5F6F7]">
      <Sidebar />
      <TopBar />
      <main className="ml-[200px] pt-12">
        <Outlet />
      </main>
    </div>
  );
}