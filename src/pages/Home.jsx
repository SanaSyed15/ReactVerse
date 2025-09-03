import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import ParticleBackground from '../components/ParticleBackground';
import {
  FaReact,
  FaGamepad,
  FaProjectDiagram,
  FaBrain,
  FaUserFriends,
  FaChartLine,
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const featuresWhyReact = [
  {
    emoji: '⚛️',
    title: 'Reusable Components',
    desc: 'Build modular, maintainable UI pieces that save time and effort.',
  },
  {
    emoji: '⚡',
    title: 'Fast & Scalable',
    desc: 'React efficiently updates and renders components, scaling from small apps to enterprise-level.',
  },
  {
    emoji: '🌐',
    title: 'Industry Standard',
    desc: 'Used by giants like Meta, Netflix, Airbnb — skills that open doors.',
  },
  {
    emoji: '🧠',
    title: 'Great Job Market',
    desc: 'React is one of the most in-demand front-end skills worldwide.',
  },
];

const platformHighlights = [
  {
    icon: <FaGamepad className="text-4xl text-cyan-400" />,
    title: 'Interactive Quiz Game',
    desc: 'Test your React knowledge and earn badges.',
  },
  {
    icon: <FaProjectDiagram className="text-4xl text-purple-400" />,
    title: 'Mini Projects',
    desc: 'Build 10+ hands-on React projects with live previews.',
  },
  {
    icon: <FaChartLine className="text-4xl text-green-400" />,
    title: 'Progress Dashboard',
    desc: 'Track your XP, streaks, and achievements.',
  },
  {
    icon: <FaBrain className="text-4xl text-yellow-400" />,
    title: 'Code Playground',
    desc: 'Experiment with code in a safe, UI-only environment.',
  },
  {
    icon: <FaUserFriends className="text-4xl text-pink-400" />,
    title: 'Community & Leaderboard',
    desc: 'Compete and connect with fellow React learners.',
  },
];

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-tr from-blue-600 to-purple-700 text-white overflow-x-hidden">
      <ParticleBackground />

      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-center min-h-[80vh] px-6 md:px-20 z-10 text-center md:text-left">
        <div data-aos="fade-up" className="mb-10 md:mb-0">
          <FaReact className="text-[9rem] animate-spin-slow drop-shadow-lg text-cyan-300" />
        </div>

        <div data-aos="fade-left" className="max-w-xl">
          <h1 className="text-5xl font-extrabold mb-4">Welcome to ReactVerse</h1>
          <p className="text-xl mb-6">
            Your interactive React playground & learning journey 🌟
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <button
              onClick={() => navigate('/projects')}
              className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-blue-100 transition"
            >
              Explore Projects
            </button>
            <button
              onClick={() => navigate('/quiz')}
              className="bg-black bg-opacity-70 text-white px-6 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition"
            >
              Take a Quiz
            </button>
          </div>
        </div>

 {/* Scroll hint */}
<div
  className="absolute bottom-6 left-1/2 -translate-x-1/2 text-lg opacity-75 animate-bounce-slow"
  data-aos="fade-in"
  data-aos-delay="1500"
>
  ↓ Scroll to explore
</div>
      </section>

      {/* Why Learn React Section */}
      <section className="max-w-7xl mx-auto px-6 py-20" data-aos="fade-up">
        <h2 className="text-4xl font-extrabold mb-12 text-center">Why Learn React?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-gray-200">
          {featuresWhyReact.map(({ emoji, title, desc }) => (
            <div
              key={title}
              className="bg-white bg-opacity-10 rounded-xl p-6 shadow-lg hover:shadow-cyan-400 transition-shadow cursor-default"
              data-aos="zoom-in"
            >
              <div className="text-5xl mb-4">{emoji}</div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-300">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ReactVerse Highlights */}
      <section className="bg-white bg-opacity-10 py-20 px-6" data-aos="fade-up">
        <h2 className="text-4xl font-extrabold mb-12 text-center text-white">
          What’s Inside ReactVerse?
        </h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-white">
          {platformHighlights.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-gradient-to-tr from-cyan-600 via-purple-700 to-pink-600 rounded-xl p-8 shadow-lg cursor-default hover:scale-105 transform transition-transform"
              data-aos="flip-left"
            >
              <div className="mb-5">{icon}</div>
              <h3 className="text-2xl font-semibold mb-3">{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Join Now CTA */}
      <section className="max-w-3xl mx-auto my-20 px-6 text-center">
        <div
          className="bg-gradient-to-r from-blue-400 via-purple-600 to-pink-500 rounded-xl p-10 shadow-xl text-white font-bold text-2xl cursor-pointer hover:scale-105 transition-transform"
          data-aos="zoom-in"
        >
          Ready to build your React superpower?
          <button
            onClick={() => navigate('/dashboard')}
            className="ml-6 px-6 py-3 bg-white text-purple-700 font-semibold rounded-full hover:bg-purple-100 transition"
          >
            Start Your Journey
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;


