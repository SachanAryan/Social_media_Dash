import { useState } from 'react'

const Stories = () => {
    const stories = [
        { id: 1, name: 'Your Story', avatar: '➕', gradient: 'from-gray-400 to-gray-500', isAdd: true },
        { id: 2, name: 'Sarah', avatar: '👩', gradient: 'from-pink-500 to-rose-500' },
        { id: 3, name: 'Mike', avatar: '👨', gradient: 'from-blue-500 to-cyan-500' },
        { id: 4, name: 'Emma', avatar: '👧', gradient: 'from-purple-500 to-pink-500' },
        { id: 5, name: 'John', avatar: '🧑', gradient: 'from-green-500 to-emerald-500' },
        { id: 6, name: 'Lisa', avatar: '👱‍♀️', gradient: 'from-yellow-500 to-orange-500' },
        { id: 7, name: 'Tom', avatar: '👦', gradient: 'from-red-500 to-pink-500' },
    ]

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 transition-colors duration-300 animate-fadeIn">
            <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide stagger-children">
                {stories.map((story, index) => (
                    <button
                        key={story.id}
                        className="flex-shrink-0 group"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br ${story.gradient} p-0.5 hover:scale-110 transition-transform duration-300 hover:shadow-lg`}>
                            <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 flex items-center justify-center transition-colors duration-300">
                                <span className="text-2xl sm:text-3xl">{story.avatar}</span>
                            </div>
                            {story.isAdd && (
                                <div className="absolute bottom-0 right-0 w-5 h-5 sm:w-6 sm:h-6 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg animate-pulse-slow">
                                    +
                                </div>
                            )}
                        </div>
                        <p className="text-xs text-center mt-2 text-gray-700 dark:text-gray-300 font-medium truncate w-16 sm:w-20">
                            {story.name}
                        </p>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default Stories
