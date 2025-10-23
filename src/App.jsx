import { useState } from 'react'
import { BrowserRouter as Router,Routes,Route,Navigate } from 'react-router-dom';
import Login from "./pages/LoginPage";
import HomePage from './pages/HomePage';
import MisPage from './pages/MisPage';
import ReportPage from './pages/ReportPage';
import ProtectedRouter from './ProtectedRouter';
import './App.css'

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

      {/* <Route path="/admin/mis" element={<MisPage/>}></Route>
       <Route path="/admin/report" element={<ReportPage/>}></Route> */}
      </Routes>
    </Router>
  )
}

export default App;
