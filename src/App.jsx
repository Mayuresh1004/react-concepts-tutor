import { useState } from 'react'
import './App.css'
import BasicProps from './components/BasicProps.jsx'
import ComplexProps from './components/ComplexProps.jsx'
import ChildrenProps from './components/ChildrenProps.jsx'
import RefProps from './components/RefProps.jsx'
import ThemeToggler,{ThemeProvider, useTheme} from './components/ThemeToggler.jsx'

function Navigation() {
  
  const isDark = true;

  const sections = [
    { id: "basic", label: "Basic Props", icon: "📦",  },
    { id: "ref", label: "Ref Props", icon: "🔗" },
    { id: "children", label: "Children Props", icon: "👶" },
    { id: "complex", label: "Complex Props", icon: "🧩" },
    { id: "theme", label: "Theme Props", icon: "🌗" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 shadow-md transition-colors ${
        isDark ? "bg-gray-800" : "bg-white"
      }`}
    >
      <div className='flex items-center'>
      <div className="container mx-auto px-4 py-4 ">
        <div className="flex flex-wrap gap-2 justify-center items-center">
          {sections.map((section) => (
            <button
              key={section.id}
              className={`
                px-4 py-2 rounded-lg font-medium transition-all bg-blue-600 text-white
                hover:bg-blue-800
              `}
            >
              <span className="mr-2">{section.icon}</span>
              {section.label}
            </button>
          ))}
          </div>
        </div>
      </div>
      <a href="https://github.com/Mayuresh1004/react-concepts-tutor" target="_blank" rel="noopener noreferrer" className="absolute right-4 top-4">
        <svg className="w-10 h-10 text-white hover:text-gray-300 " fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      </a>
    </nav>
  );
}


function App() {

  return (
    <>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </>
  )
}

function AppContent(){
  const {isDark} = useTheme() ;
  return (

      <div
      className={`min-h-screen bg-gray-800 ${
        isDark ? "bg-gray-900" : "bg-purple-400"
      }`}
    >     
     <Navigation />
      <div className="container mx-auto px-4 py-8">
              <header
                className={`text-center mb-12 transition-colors ${
                  isDark ? "text-white" : "text-gray-800"
                }`}
              >
                <h1 className={`text-5xl font-bold mb-4 ${isDark ? "text-gray-600" : "text-gray-100"}`}>React Props Explained</h1>
                <p
                  className={`text-xl ${isDark ? "text-gray-300" : "text-gray-600"}`}
                >
                  A comprehensive guide to understanding props in React
                </p>
                
              </header>
              <div className="space-y-8">
                <div id="basic" className="scroll-mt-200">
                  <BasicProps />
                </div>
                <div id="basic" className="scroll-mt-200">
            <ChildrenProps />
          </div>
          <div id="basic" className="scroll-mt-200">
            <ComplexProps />
          </div>
          <div id="basic" className="scroll-mt-200">
            <RefProps />
          </div>
          <div id="basic" className="scroll-mt-200">
            <ThemeToggler />
          </div>
        </div>
        <footer
          className={`mt-12 text-center pb-8 transition-colors ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}
        >
          <p className="text-sm">
            Made with ❤️ 
          </p>
        </footer>
      </div>

    </div>
  );
}

export default App
