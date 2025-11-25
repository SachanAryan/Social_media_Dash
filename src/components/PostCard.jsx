import { useState } from 'react'

const PostCard = ({ post, onLike }) => {
    const [showComments, setShowComments] = useState(false)
    const [isLiking, setIsLiking] = useState(false)

    const handleLikeClick = () => {
        setIsLiking(true)
        onLike(post.id)
        setTimeout(() => setIsLiking(false), 500)
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover-lift animate-fadeIn">
            {/* Post Header */}
            <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-xl sm:text-2xl animate-gradient">
                        {post.avatar}
                    </div>
                    <div>
                        <h3 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-gray-100">{post.author}</h3>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{post.username} • {post.time}</p>
                    </div>
                </div>
                <button className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors hover:scale-110 duration-200">
                    <span className="text-2xl">⋯</span>
                </button>
            </div>

            {/* Post Content */}
            <div className="px-4 pb-3">
                <p className="text-sm sm:text-base text-gray-800 dark:text-gray-200 leading-relaxed">{post.content}</p>
            </div>

            {/* Post Image */}
            {post.image && (
                <div className="w-full aspect-video bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 flex items-center justify-center animate-gradient hover:scale-[1.02] transition-transform duration-500">
                    <span className="text-7xl sm:text-9xl">{post.image}</span>
                </div>
            )}

            {/* Post Stats */}
            <div className="px-4 py-3 flex items-center justify-between text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                <span className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer">{post.likes} likes</span>
                <div className="flex gap-3 sm:gap-4">
                    <span className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer">{post.comments} comments</span>
                    <span className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer">{post.shares} shares</span>
                </div>
            </div>

            {/* Post Actions */}
            <div className="px-2 sm:px-4 py-2 border-t border-gray-200 dark:border-gray-700 flex items-center justify-around">
                <button
                    onClick={handleLikeClick}
                    className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg transition-all duration-200 ${post.liked
                            ? 'text-red-500 bg-red-50 dark:bg-red-900/20'
                            : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        } ${isLiking ? 'animate-heartBeat' : ''}`}
                >
                    <span className="text-lg sm:text-xl">{post.liked ? '❤️' : '🤍'}</span>
                    <span className="text-sm sm:text-base font-medium hidden sm:inline">Like</span>
                </button>

                <button
                    onClick={() => setShowComments(!showComments)}
                    className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-105"
                >
                    <span className="text-lg sm:text-xl">💬</span>
                    <span className="text-sm sm:text-base font-medium hidden sm:inline">Comment</span>
                </button>

                <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-105">
                    <span className="text-lg sm:text-xl">🔄</span>
                    <span className="text-sm sm:text-base font-medium hidden sm:inline">Share</span>
                </button>
            </div>

            {/* Comments Section */}
            {showComments && (
                <div className="px-4 pb-4 border-t border-gray-200 dark:border-gray-700 pt-4 space-y-3 animate-slideInLeft">
                    <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center text-sm flex-shrink-0">
                            👤
                        </div>
                        <div className="flex-1">
                            <input
                                type="text"
                                placeholder="Write a comment..."
                                className="w-full px-4 py-2 text-sm sm:text-base bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
                            />
                        </div>
                    </div>

                    {/* Sample Comments */}
                    <div className="space-y-3 mt-4">
                        <div className="flex items-start gap-3 animate-fadeIn">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 flex items-center justify-center text-sm flex-shrink-0">
                                👥
                            </div>
                            <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-2xl px-4 py-2">
                                <p className="font-semibold text-xs sm:text-sm text-gray-900 dark:text-gray-100">Alex Smith</p>
                                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">Great post! Love it! 🔥</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default PostCard
