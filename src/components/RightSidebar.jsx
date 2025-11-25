const RightSidebar = () => {
    const trending = [
        { id: 1, tag: '#WebDevelopment', posts: '12.5K posts' },
        { id: 2, tag: '#ReactJS', posts: '8.3K posts' },
        { id: 3, tag: '#TailwindCSS', posts: '6.7K posts' },
        { id: 4, tag: '#JavaScript', posts: '15.2K posts' },
        { id: 5, tag: '#Frontend', posts: '9.1K posts' },
    ]

    const suggestions = [
        { id: 1, name: 'Tech Community', username: '@techcom', avatar: '💻', followers: '12.5K' },
        { id: 2, name: 'Design Hub', username: '@designhub', avatar: '🎨', followers: '8.3K' },
        { id: 3, name: 'Code Masters', username: '@codemasters', avatar: '⚡', followers: '15.2K' },
    ]

    return (
        <div className="space-y-6 sticky top-20 animate-slideInRight">
            {/* Trending Topics */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 transition-colors duration-300 hover:shadow-xl">
                <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                    Trending Topics <span className="animate-bounce-slow">🔥</span>
                </h2>
                <div className="space-y-3 stagger-children">
                    {trending.map((topic, index) => (
                        <button
                            key={topic.id}
                            style={{ animationDelay: `${index * 0.1}s` }}
                            className="w-full text-left p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 group hover:scale-105 hover:shadow-md"
                        >
                            <p className="font-semibold text-purple-600 dark:text-purple-400 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                                {topic.tag}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{topic.posts}</p>
                        </button>
                    ))}
                </div>
                <button className="w-full mt-4 text-purple-600 dark:text-purple-400 font-medium hover:text-purple-700 dark:hover:text-purple-300 transition-colors hover:scale-105 duration-200">
                    Show more
                </button>
            </div>

            {/* Suggestions */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 transition-colors duration-300 hover:shadow-xl">
                <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                    Suggested for you <span className="animate-pulse-slow">✨</span>
                </h2>
                <div className="space-y-4 stagger-children">
                    {suggestions.map((user, index) => (
                        <div key={user.id} className="flex items-center justify-between group" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-2xl animate-gradient group-hover:scale-110 transition-transform duration-300">
                                    {user.avatar}
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                        {user.name}
                                    </p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{user.username}</p>
                                    <p className="text-xs text-gray-400 dark:text-gray-500">{user.followers} followers</p>
                                </div>
                            </div>
                            <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-full hover:shadow-lg hover:scale-105 transition-all duration-200 text-sm">
                                Follow
                            </button>
                        </div>
                    ))}
                </div>
                <button className="w-full mt-4 text-purple-600 dark:text-purple-400 font-medium hover:text-purple-700 dark:hover:text-purple-300 transition-colors hover:scale-105 duration-200">
                    See all
                </button>
            </div>

            {/* Footer */}
            <div className="text-center text-sm text-gray-500 dark:text-gray-400 space-y-2 animate-fadeIn">
                <div className="flex flex-wrap justify-center gap-3">
                    <a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors hover:scale-110 duration-200">About</a>
                    <a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors hover:scale-110 duration-200">Help</a>
                    <a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors hover:scale-110 duration-200">Privacy</a>
                    <a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors hover:scale-110 duration-200">Terms</a>
                </div>
                <p className="text-xs">© 2025 SocialHub. All rights reserved.</p>
            </div>
        </div>
    )
}

export default RightSidebar
