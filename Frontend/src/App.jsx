import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import HomePage from './Pages/Home/home';
import Register from './Pages/Login&Register&Verify/register';
import Login from './Pages/Login&Register&Verify/login';
import VerifyNewUser from './Pages/Login&Register&Verify/verifyNewAccount';
import Project from './Pages/Projects/projectNavigation';
import ERDiagram from './Pages/Login&Register&Verify/ERDiagram';
function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verifyAccount" element={<VerifyNewUser />} />
        <Route path="/project" element={<Project />} />
        <Route path="/ERDiagram" element={<ERDiagram />} />
      </Routes>
    </Router>
  );
}

export default App
