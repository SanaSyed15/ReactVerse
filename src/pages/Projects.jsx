import { useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';

const projectsData = [
  {
    id: 1,
    title: 'Typing Application',
    level: '🔥 Beginner',
    img: '/projects/1.png',
    description: 'Typing Application.',
  },
  {
    id: 2,
    title: 'React Props Demo',
    level: '💡 Challenge',
    img: '/projects/2.png',
    description: 'React Props Demo.',
  },
  {
    id: 3,
    title: 'Counter Application',
    level: '🔥 Beginner',
    img: '/projects/3.png',
    description: 'Counter Application.',
  },
  {
    id: 4,
    title: 'React To-Do-List',
    level: '💡 Challenge',
    img: '/projects/4.png',
    description: 'React To-Do-List.',
  },
  {
    id: 5,
    title: 'Dynamic Image Gallery',
    level: '🔥 Beginner',
    img: '/projects/5.png',
    description: 'Dynamic Image Gallery.',
  },
  {
    id: 6,
    title: 'Registration Form',
    level: '🔥 Beginner',
    img: '/projects/6.png',
    description: 'Registration Form.',
  },
  {
    id: 7,
    title: 'ProfileCard',
    level: '💡 Challenge',
    img: '/projects/7.png',
    description: 'ProfileCard.',
  },
  {
    id: 8,
    title: 'Reminder App',
    level: '🔥 Beginner',
    img: '/projects/8.png',
    description: 'Reminder App.',
  },
  {
    id: 9,
    title: 'BrowserRouter',
    level: '💡 Challenge',
    img: '/projects/9.png',
    description: 'BrowserRouter.',
  },
  {
    id: 10,
    title: 'User Data',
    level: '🔥 Beginner',
    img: '/projects/10.png',
    description: 'User Data.',
  },
];

const Projects = () => {
  const [modalProject, setModalProject] = useState(null);

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12 px-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-12 text-center">ReactVerse Projects</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {projectsData.map(({ id, title, level, img }) => (
          <div
            key={id}
            onClick={() => setModalProject(projectsData.find(p => p.id === id))}
            className="relative cursor-pointer group perspective"
            title={`${title} - ${level}`}
          >
            <div className="relative h-64 w-full rounded-xl shadow-lg transition-transform duration-500 transform-style-preserve-3d group-hover:rotate-y-180">
              {/* Front Side */}
              <div className="absolute backface-hidden inset-0 rounded-xl overflow-hidden border-2 border-transparent group-hover:border-cyan-400 shadow-lg bg-gradient-to-br from-gray-800 to-gray-900 flex flex-col items-center justify-center">
                <img
                  src={img}
                  alt={title}
                  className="w-full h-40 object-cover rounded-t-xl"
                  draggable="false"
                />
                <div className="p-4 text-center">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <span className="inline-block mt-2 text-sm bg-cyan-500 text-white rounded-full px-3 py-1 select-none">
                    {level}
                  </span>
                </div>
              </div>

              {/* Back Side */}
              <div className="absolute backface-hidden inset-0 rounded-xl bg-cyan-700 bg-opacity-90 flex flex-col items-center justify-center text-center p-4 text-white rotate-y-180 shadow-lg">
                <p className="text-sm opacity-90">Click to view details →</p>
                <span className="text-5xl mt-2">{level.includes('Beginner') ? '🔥' : '💡'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalProject && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-6"
          onClick={() => setModalProject(null)}
        >
          <div
            className="bg-gray-900 rounded-xl shadow-2xl max-w-3xl w-full p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalProject(null)}
              className="absolute top-4 right-4 text-white hover:text-cyan-400 text-2xl"
              aria-label="Close modal"
            >
              <AiOutlineClose />
            </button>
            <h2 className="text-3xl font-bold mb-4">{modalProject.title}</h2>
            <img
              src={modalProject.img}
              alt={modalProject.title}
              className="w-full rounded-lg mb-6"
              draggable="false"
            />
            <p className="text-gray-300">{modalProject.description}</p>
          </div>
        </div>
      )}

      <style>{`
        .perspective {
          perspective: 1000px;
        }
        .transform-style-preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .group-hover\\:rotate-y-180:hover {
          transform: rotateY(180deg);
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
};

export default Projects;
