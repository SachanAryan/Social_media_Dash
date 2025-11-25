const Header = () => {
    return (
        <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 animate-slideInLeft">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-14 sm:h-16">
                    {/* Logo (Mobile) */}
                    <div className="lg:hidden">
                        <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                            SocialHub
                        </h1>
                    </div>

                    {/* Search Bar */}
                    <div className="hidden sm:flex flex-1 max-w-2xl mx-auto">
                        <div className="relative w-full group">
                            <input
                                type="text"
                                placeholder="Search posts, people, or topics..."
                                className="w-full px-4 py-2 pl-10 sm:pl-12 text-sm sm:text-base bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200 group-hover:shadow-md"
                            />
                            <span className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg sm:text-xl">
                                🔍
                            </span>
                        </div>
                    </div>

                    {/* User Profile */}
                    <div className="flex items-center gap-2 sm:gap-4">
                        <button className="relative p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all duration-200 hover:scale-110">
                            <span className="text-xl sm:text-2xl">🔔</span>
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse-slow"></span>
                        </button>

                        <div className="flex items-center gap-2 sm:gap-3 cursor-pointer hover:opacity-80 transition-opacity group">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-sm sm:text-base animate-gradient group-hover:scale-110 transition-transform duration-300">
                                A
                            </div>
                            <div className="hidden md:block">
                                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Aryan</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">@aryan_dev</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Search */}
            <div className="sm:hidden px-4 pb-3">
                <div className="relative w-full">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full px-4 py-2 pl-10 text-sm bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
                    />
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        🔍
                    </span>
                </div>
            </div>
        </header>
    )
}

export default Header
