import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const videos = [
  {
    id: '1',
    title: 'React Basics Crash Course',
    desc: 'Learn the fundamentals of React in this quick-start guide.',
    url: 'https://www.youtube.com/embed/dGcsHMXbSOA',
  },
  {
    id: '2',
    title: 'React Hooks in Depth',
    desc: 'Understand useState, useEffect and more hooks essentials.',
    url: 'https://www.youtube.com/embed/f687hBjwFcM',
  },
  {
    id: '3',
    title: 'Building a React Project',
    desc: 'Step-by-step project build from scratch using React.',
    url: 'https://www.youtube.com/embed/Ke90Tje7VS0',
  },
  {
    id: '4',
    title: 'React Router Tutorial',
    desc: 'Navigate your React apps with ease using React Router.',
    url: 'https://www.youtube.com/embed/Law7wfdg_ls',
  },
  {
    id: '5',
    title: 'State Management with Redux',
    desc: 'Manage global state in React applications using Redux.',
    url: 'https://www.youtube.com/embed/93p3LxR9xfM',
  },
  {
    id: '6',
    title: 'React Performance Optimization',
    desc: 'Tips and tricks to make your React apps blazing fast.',
    url: 'https://www.youtube.com/embed/2O0TCeAkqMs',
  },
];

const Videos = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 text-white px-6 py-16">
      <h1 className="text-4xl font-bold mb-12 text-center" data-aos="fade-down">
        🎥 ReactVerse Video Tutorials
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {videos.map(({ id, title, desc, url }) => (
          <div
            key={id}
            className="bg-white bg-opacity-10 rounded-xl shadow-lg overflow-hidden cursor-pointer hover:scale-105 transform transition-transform"
            data-aos="fade-up"
            data-aos-delay={id * 100}
          >
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                src={url}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-300">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Videos;
