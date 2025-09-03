import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';

const teamMembers = [
  {
    id: 1,
    name: "Sana Syed",
    role: "Founder & Lead Developer",
    photo: "public/projects/sana.jpg",
    twitter: "https://twitter.com/sanas",
    linkedin: "https://www.linkedin.com/in/sana-syed-58a3ab251?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    github: "https://github.com/SanaSyed15",
  },
  {
    id: 2,
    name: "Prerana A Shetty",
    role: "UI/UX Designer",
    photo: "public/projects/prerana.jpg",
    twitter: "https://twitter.com/arjunp",
    linkedin: "https://www.linkedin.com/in/prerana-a-shetty-ba9b7026a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    github: "https://github.com/shettyprerna2607",
  },
  {
    id: 3,
    name: "Princia D'Almeida",
    role: "React Mentor",
    photo: "public/projects/princia.jpg",
    twitter: "https://twitter.com/mayak",
    linkedin: "https://www.linkedin.com/in/princia-d-almeida-076b602a7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    github: "https://github.com/princiaalmeida",
  },
  {
    id: 4,
    name: "Meghana M",
    role: "Backend Engineer",
    photo: "public/projects/meghana.jpg",
    twitter: "https://x.com/MeghanaM483123",
    linkedin: "https://www.linkedin.com/in/meghana-m-aa84912a8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    github: "https://github.com/MEGHANA-M-1176/",
  },
];

const Team = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white px-6 py-16">
      <h1 className="text-4xl font-extrabold mb-12 text-center" data-aos="fade-down">
        👥 Meet the ReactVerse Team
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {teamMembers.map(({ id, name, role, photo, twitter, linkedin, github }) => (
          <div
            key={id}
            className="bg-white bg-opacity-10 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-cyan-400 transition-shadow cursor-default"
            data-aos="fade-up"
            data-aos-delay={id * 150}
          >
            <img
              src={photo}
              alt={name}
              className="w-32 h-32 rounded-full mb-4 object-cover border-4 border-cyan-500"
            />
            <h2 className="text-xl font-semibold">{name}</h2>
            <p className="text-cyan-300 mb-4">{role}</p>

            <div className="flex space-x-6 text-cyan-400 text-2xl">
              <a href={twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <FaTwitter className="hover:text-cyan-200 transition" />
              </a>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin className="hover:text-cyan-200 transition" />
              </a>
              <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub className="hover:text-cyan-200 transition" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
