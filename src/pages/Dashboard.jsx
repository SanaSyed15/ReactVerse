// pages/Dashboard.jsx
import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaFire, FaBolt, FaMedal, FaUser } from 'react-icons/fa';

const Dashboard = () => {
  const [xp, setXp] = useState(70); // percent out of 100
  const [streak, setStreak] = useState(5);

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <div className="min-h-screen px-6 py-16 bg-gradient-to-br from-indigo-700 to-purple-800 text-white">
      <h1 className="text-4xl font-bold mb-12 text-center" data-aos="fade-down">
        Your ReactVerse Dashboard
      </h1>

      {/* Profile */}
      <div className="max-w-xl mx-auto bg-white bg-opacity-10 p-6 rounded-xl flex items-center gap-6 shadow-lg" data-aos="fade-right">
        <div className="text-5xl">👩‍💻</div>
        <div>
          <h2 className="text-2xl font-bold">Sana Reactor</h2>
          <p className="text-sm opacity-80">React Learner since 2025</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-10 max-w-xl mx-auto" data-aos="fade-up">
        <p className="mb-2 font-semibold">XP Progress</p>
        <div className="w-full bg-white bg-opacity-20 h-6 rounded-full overflow-hidden">
          <div
            className="bg-cyan-400 h-6 transition-all duration-1000"
            style={{ width: `${xp}%` }}
          ></div>
        </div>
        <p className="text-sm mt-2 text-right">{xp}% XP</p>
      </div>

      {/* Streak */}
      <div className="mt-10 text-center" data-aos="zoom-in">
        <div className="inline-flex items-center gap-3 bg-white bg-opacity-10 px-6 py-4 rounded-full shadow-md">
          <FaFire className="text-2xl text-orange-400" />
          <p className="text-lg font-semibold">🔥 {streak}-Day Streak</p>
        </div>
      </div>

      {/* Badges */}
      <div className="mt-14">
        <h3 className="text-2xl font-semibold mb-6 text-center" data-aos="fade-up">Achievements</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="bg-white bg-opacity-10 p-4 rounded-xl text-center shadow-lg hover:scale-105 transition-transform" data-aos="zoom-in">
            <FaBolt className="text-3xl text-yellow-400 mx-auto mb-2" />
            <p>⚡ Fast Starter</p>
          </div>
          <div className="bg-white bg-opacity-10 p-4 rounded-xl text-center shadow-lg hover:scale-105 transition-transform" data-aos="zoom-in">
            <FaMedal className="text-3xl text-lime-300 mx-auto mb-2" />
            <p>🏅 Quiz Rookie</p>
          </div>
          <div className="bg-white bg-opacity-10 p-4 rounded-xl text-center shadow-lg hover:scale-105 transition-transform" data-aos="zoom-in">
            <FaUser className="text-3xl text-pink-300 mx-auto mb-2" />
            <p>👥 Team Builder</p>
          </div>
          <div className="bg-white bg-opacity-10 p-4 rounded-xl text-center shadow-lg hover:scale-105 transition-transform" data-aos="zoom-in">
            <FaFire className="text-3xl text-red-400 mx-auto mb-2" />
            <p>🔥 5-Day Streak</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
