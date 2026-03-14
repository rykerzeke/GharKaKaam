import Sidebar from './Sidebar';
import Topbar from './Topbar';
import useSidebarStore from '../../store/sidebarStore';

export default function AppLayout({ children, title }) {
  const { collapsed } = useSidebarStore();

  return (
    <div className="app-layout">
      <Sidebar />
      <div className={`app-main ${collapsed ? 'collapsed' : ''}`}>
        <Topbar title={title} />
        <div className="app-content">
          <div className="page-enter">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
