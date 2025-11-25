import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Stories from './components/Stories'
import PostFeed from './components/PostFeed'
import RightSidebar from './components/RightSidebar'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
        <div className="flex">
          {/* Left Sidebar */}
          <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />

          {/* Main Content */}
          <main className="flex-1 lg:ml-64">
            <Header />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Feed Section */}
                <div className="lg:col-span-2 space-y-6">
                  <Stories />
                  <PostFeed />
                </div>

                {/* Right Sidebar */}
                <div className="hidden lg:block">
                  <RightSidebar />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
