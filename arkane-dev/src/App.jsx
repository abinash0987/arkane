import { HashRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home.jsx';
import QuickEntry127 from './pages/QuickEntry127.jsx';
import QuickEntry114 from './pages/QuickEntry114.jsx';
import FullEntry114 from './pages/FullEntry114.jsx';
import FullEntry127 from './pages/FullEntry127.jsx';
import CaptiveProduction750mt from './pages/CaptiveProduction750mt.jsx';
import CaptiveProduction1100mt from './pages/CaptiveProduction1100mt.jsx';
import FinalRejectionQC from './pages/FinalRejectionQC.jsx';
import FinalProduction from './pages/FinalProduction.jsx';
import CategoryManager from './pages/CategoryManager.jsx';
import Records from './pages/Records.jsx';
import Settings from './pages/Settings.jsx';
import ViewRecord from './pages/ViewRecord.jsx';
import Backup from './pages/Backup.jsx';

export default function App() {
  return (
    <HashRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quick-entry-127" element={<QuickEntry127 />} />
          <Route path="/quick-entry-114" element={<QuickEntry114 />} />
          <Route path="/full-entry-114" element={<FullEntry114 />} />
          <Route path="/full-entry-127" element={<FullEntry127 />} />
          <Route path="/captive-production-750mt" element={<CaptiveProduction750mt />} />
          <Route path="/captive-production-1100mt" element={<CaptiveProduction1100mt />} />
          <Route path="/final-rejection-qc" element={<FinalRejectionQC />} />
          <Route path="/final-production" element={<FinalProduction />} />
          <Route path="/category-manager" element={<CategoryManager />} />
          <Route path="/records" element={<Records />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/view-record/:id" element={<ViewRecord />} />
          <Route path="/backup" element={<Backup />} />
        </Routes>
      </div>
    </HashRouter>
  );
}
