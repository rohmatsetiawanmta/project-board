import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <Router>
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<Navigate to="/project-board" replace />} />
        {/* <Route path="/project-board" element={<Home />} /> */}
        {/* <Route path="/split-bill/:id" element={<BillDetail />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
