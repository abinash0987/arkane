import { useNavigate, useLocation } from 'react-router-dom';

// Shared top navigation bar with logo, page title, back button and breadcrumb trail.
// Reconstructed verbatim from the shipped bundle (behavior-preserving).
export default function Breadcrumb({ currentPage, showBackButton = true }) {
  const navigate = useNavigate();
  const location = useLocation();

  const trail = (() => {
    const p = location.pathname;
    switch (p) {
      case '/':
        return [{ name: 'Home', path: '/' }];
      case '/quick-entry-127':
        return [
          { name: 'Home', path: '/' },
          { name: 'Quick Entry', path: '/quick-entry-127' },
        ];
      case '/quick-entry-114':
        return [
          { name: 'Home', path: '/' },
          { name: 'Quick Entry', path: '/quick-entry-114' },
        ];
      case '/records-manager':
        return [
          { name: 'Home', path: '/' },
          { name: 'Records Manager', path: '/records-manager' },
        ];
      case '/settings':
        return [
          { name: 'Home', path: '/' },
          { name: 'Settings', path: '/settings' },
        ];
      default:
        return p.startsWith('/view-record/')
          ? [
              { name: 'Home', path: '/' },
              { name: 'Records Manager', path: '/records-manager' },
              { name: 'View Record', path: p },
            ]
          : [{ name: 'Home', path: '/' }];
    }
  })();

  const handleBack = () => {
    if (location.pathname.startsWith('/view-record/')) {
      navigate('/records-manager');
    } else {
      const idx = trail.findIndex((t) => t.path === location.pathname);
      idx > 0 ? navigate(trail[idx - 1].path) : navigate('/');
    }
  };

  const backLabel = () => {
    if (location.pathname.startsWith('/view-record/')) return '← Back to Records';
    const idx = trail.findIndex((t) => t.path === location.pathname);
    return idx > 0 ? `← Back to ${trail[idx - 1].name}` : '← Back to Home';
  };

  return (
    <div className="breadcrumb-nav">
      <div className="breadcrumb-content">
        <div className="breadcrumb-left">
          <img src="./logo.svg" alt="Arkane Logo" className="nav-logo" />
          <h1>{currentPage}</h1>
        </div>
        <div className="breadcrumb-right">
          {showBackButton && (
            <button onClick={handleBack} className="back-btn">
              {backLabel()}
            </button>
          )}
        </div>
      </div>
      <div className="breadcrumb-trail">
        {trail.map((item, i) => (
          <div className="breadcrumb-item" key={item.path}>
            {i > 0 && <span className="breadcrumb-separator">›</span>}
            <button
              onClick={() => navigate(item.path)}
              className={`breadcrumb-link ${item.path === location.pathname ? 'active' : ''}`}
              disabled={item.path === location.pathname}
            >
              {item.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
