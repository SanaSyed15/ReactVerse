import { useEffect, useState, useRef } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaReact, FaSun, FaMoon, FaRedo, FaEraser } from 'react-icons/fa';

const defaultCode = `// Start typing React code here...
function HelloWorld() {
  return <h1>Hello ReactVerse!</h1>;
}`;

const Playground = () => {
  const [code, setCode] = useState(defaultCode);
  const [theme, setTheme] = useState('dark');
  const editorRef = useRef(null);
  const previewRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const toggleTheme = () => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  };

  const clearCode = () => setCode('');
  const resetCode = () => setCode(defaultCode);

  return (
    <div
      className={`min-h-screen px-6 py-16 relative overflow-hidden ${
        theme === 'dark'
          ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 text-white'
          : 'bg-gray-100 text-gray-900'
      }`}
    >
      {/* Bouncing React Atom */}
      <FaReact
        className={`absolute bottom-6 right-6 text-6xl animate-bounce-slow pointer-events-none opacity-30 ${
          theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
        }`}
        data-aos="zoom-in"
      />

      {/* Header */}
      <h1
        className="text-4xl font-bold mb-10 text-center"
        data-aos="fade-up"
      >
        🧪 ReactVerse Playground
      </h1>

      {/* Theme & Clear/Reset Buttons */}
      <div className="max-w-6xl mx-auto flex justify-end gap-4 mb-6">
        <button
          onClick={toggleTheme}
          aria-label="Toggle light/dark theme"
          className="p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 transition"
        >
          {theme === 'dark' ? (
            <FaSun className="text-yellow-400" />
          ) : (
            <FaMoon className="text-gray-800" />
          )}
        </button>
        <button
          onClick={clearCode}
          aria-label="Clear code editor"
          className="p-2 rounded-full hover:bg-red-200 dark:hover:bg-red-700 transition"
        >
          <FaEraser className="text-red-600" />
        </button>
        <button
          onClick={resetCode}
          aria-label="Reset code editor"
          className="p-2 rounded-full hover:bg-green-200 dark:hover:bg-green-700 transition"
        >
          <FaRedo className="text-green-600" />
        </button>
      </div>

      {/* Editor & Preview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto" style={{ minHeight: '320px' }}>
        {/* Editor */}
        <div
          data-aos="fade-right"
          className={`rounded-xl p-4 shadow-lg flex flex-col ${
            theme === 'dark' ? 'bg-[#1e1e2f] text-green-300' : 'bg-white text-green-900 border border-gray-300'
          }`}
          ref={editorRef}
        >
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
            Code Editor 💻
            <span className="text-sm font-normal opacity-70">(UI-only)</span>
          </h2>
          <textarea
            spellCheck={false}
            className={`flex-grow resize-y rounded-lg bg-transparent font-mono text-sm p-4 outline-none scrollbar-thin scrollbar-thumb-cyan-500 border border-cyan-700 ${
              theme === 'dark' ? 'text-green-300' : 'text-green-900'
            }`}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Start typing your React code..."
          />
          <small className="mt-2 opacity-60 text-xs select-none">
            * This editor does not execute code.
          </small>
        </div>

        {/* Preview */}
        <div
          data-aos="fade-left"
          className={`rounded-xl p-6 shadow-lg border border-purple-500 flex flex-col ${
            theme === 'dark' ? 'bg-[#111827] text-gray-300' : 'bg-gray-50 text-gray-800'
          }`}
          ref={previewRef}
        >
          <h2 className="text-xl font-semibold mb-4">Preview 🔍</h2>
          <pre
            className={`flex-grow overflow-auto whitespace-pre-wrap font-mono text-sm rounded-lg p-4 border border-gray-700 scrollbar-thin scrollbar-thumb-purple-500 ${
              theme === 'dark' ? 'bg-gray-900' : 'bg-white'
            }`}
          >
            {code.trim() ? code : '// Output will appear here...'}
          </pre>
        </div>
      </div>

      {/* Footer Note */}
      <p className="text-center text-sm mt-10 opacity-70" data-aos="fade-up">
        * This is a UI-only editor. React logic isn’t executed — just for practice & style.
      </p>
    </div>
  );
};

export default Playground;
