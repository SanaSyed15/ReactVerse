import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white dark:bg-gray-900 shadow-md p-4 flex justify-between items-center z-50">
      <div className="text-xl font-bold">ReactVerse</div>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/playground">Playground</Link>
        <Link to="/videos">Videos</Link>
        <Link to="/quiz">Quiz</Link>
        <Link to="/team">Team</Link>
      </div>
    </nav>
  );
};

export default Navbar;
