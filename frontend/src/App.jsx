
import Sidebar from "./Sidebar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import ScanHistory from "./pages/ScanHistory";
import Findings from "./pages/Findings";
//import Reports from "./pages/Reports";
import Settings from "./pages/Settings"
import APIStatus from "./APIStatus";
function App() {
  return (
    <BrowserRouter>
      <div className="container-fluid bg-dark text-white min-vh-100">

        <div className="row">

          <div className="col-md-2 p-0">
            <Sidebar />

          </div>

          <div className="col-md-10 py-4 px-4">

            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/history" element={<ScanHistory/>}/>
              <Route path="/findings" element={<Findings/>}/>
              {/*<Route path="/reports" element={<Reports/>}/>*/}
              <Route path="/settings" element={<Settings/>}/>
            </Routes>

          </div>

        </div>
         <APIStatus/>
      </div>
    </BrowserRouter>
               
  );
}

export default App;
