import React from 'react';
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import Login from "./pages/LoginPage";
import HomePage from './pages/HomePage';
import MisPage from './pages/MisPage';
import ReportPage from './pages/ReportPage';
import ProtectedRouter from './ProtectedRouter';

function App() {

  return (
    <Router>
      <Routes>
      <Route path="/" element={<Login ></Login>} ></Route>
      <Route path="/home" element={<ProtectedRouter 
                                        role={["nipun_mis","nipun_report"]}><HomePage/>
                                        </ProtectedRouter>}>
      </Route>
      <Route path="/mis" element={<ProtectedRouter 
                                        role={["nipun_mis"]}><MisPage/>
                                        </ProtectedRouter>}>
      </Route>
      <Route path="/report" element={<ProtectedRouter 
                                        role={["nipun_report"]}><ReportPage/>
                                        </ProtectedRouter>}>
      </Route>

      </Routes>
    </Router>
  )
}

export default App;
