import { useState } from 'react'
import PostCard from './PostCard'

const PostFeed = () => {
    const [posts, setPosts] = useState([
        {
            id: 1,
            author: 'Sarah Johnson',
            username: '@sarahj',
            avatar: '👩',
            time: '2h ago',
            content: 'Just launched my new portfolio website! 🚀 Built with React and Tailwind CSS. Check it out and let me know what you think!',
            image: null,
            likes: 234,
            comments: 45,
            shares: 12,
            liked: false,
        },
        {
            id: 2,
            author: 'Mike Chen',
            username: '@mikechen',
            avatar: '👨',
            time: '4h ago',
            content: 'Beautiful sunset today! 🌅 Nature never fails to amaze me.',
            image: '🌅',
            likes: 567,
            comments: 89,
            shares: 23,
            liked: true,
        },
        {
            id: 3,
            author: 'Emma Wilson',
            username: '@emmaw',
            avatar: '👧',
            time: '6h ago',
            content: 'Coffee and code ☕💻 Perfect combination for a productive morning!',
            image: '☕',
            likes: 432,
            comments: 67,
            shares: 18,
            liked: false,
        },
        {
            id: 4,
            author: 'John Doe',
            username: '@johndoe',
            avatar: '🧑',
            time: '8h ago',
            content: 'Excited to announce that I\'m starting a new position as a Senior Developer! 🎉 Thank you everyone for your support!',
            image: null,
            likes: 892,
            comments: 156,
            shares: 45,
            liked: true,
        },
    ])

    const handleLike = (postId) => {
        setPosts(posts.map(post =>
            post.id === postId
                ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
                : post
        ))
    }

    return (
        <div className="space-y-6">
            {/* Create Post */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 transition-colors duration-300 hover:shadow-xl animate-fadeIn">
                <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white text-lg sm:text-2xl animate-gradient flex-shrink-0">
                        A
                    </div>
                    <input
                        type="text"
                        placeholder="What's on your mind, Aryan?"
                        className="flex-1 px-4 py-2 sm:py-3 text-sm sm:text-base bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200 hover:shadow-md"
                    />
                </div>
                <div className="flex items-center gap-2 sm:gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex-wrap">
                    <button className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-105">
                        <span className="text-lg sm:text-xl">📷</span>
                        <span className="text-xs sm:text-sm font-medium">Photo</span>
                    </button>
                    <button className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-105">
                        <span className="text-lg sm:text-xl">🎥</span>
                        <span className="text-xs sm:text-sm font-medium">Video</span>
                    </button>
                    <button className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-105">
                        <span className="text-lg sm:text-xl">😊</span>
                        <span className="text-xs sm:text-sm font-medium">Feeling</span>
                    </button>
                </div>
            </div>

            {/* Posts */}
            <div className="space-y-6 stagger-children">
                {posts.map((post, index) => (
                    <div key={post.id} style={{ animationDelay: `${index * 0.1}s` }}>
                        <PostCard post={post} onLike={handleLike} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default PostFeed
