import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import Projects from './pages/Projects';
import Dashboard from './pages/Dashboard';
import Playground from './pages/Playground';
import Videos from './pages/Videos';
import QuizGame from './pages/QuizGame';
import Team from './pages/Team';


function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-16"> {/* Add padding top to prevent content overlap */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/quiz" element={<QuizGame />} />
          <Route path="/team" element={<Team />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
