'use client';

import * as React from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Heart, MessageCircle, Bookmark, Instagram } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface InstagramPost {
  id: string;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: number;
  date: string;
  author: string;
  authorAvatar?: string;
}

// Mock data for Instagram posts
const mockInstagramPosts: InstagramPost[] = [
  {
    id: '1',
    imageUrl: '/watches/rolex.png',
    caption: 'Classic elegance meets modern sophistication ⌚✨',
    likes: 2453,
    comments: 87,
    date: '2 hours ago',
    author: 'BestSellerWatch',
  },
  {
    id: '2',
    imageUrl: '/watches/omega.png',
    caption: 'The perfect timepiece for every occasion 🌟',
    likes: 1892,
    comments: 64,
    date: '5 hours ago',
    author: 'BestSellerWatch',
  },
  {
    id: '3',
    imageUrl: '/watches/patek1.png',
    caption: 'Luxury redefined. Discover our exclusive collection 💎',
    likes: 3201,
    comments: 112,
    date: '8 hours ago',
    author: 'BestSellerWatch',
  },
  {
    id: '4',
    imageUrl: '/watches/richard.png',
    caption: 'Innovation meets tradition in this masterpiece ⚡',
    likes: 2765,
    comments: 93,
    date: '1 day ago',
    author: 'BestSellerWatch',
  },
  {
    id: '5',
    imageUrl: '/watches/jacob.png',
    caption: 'Timeless design for the modern gentleman 🎩',
    likes: 1543,
    comments: 48,
    date: '1 day ago',
    author: 'BestSellerWatch',
  },
  {
    id: '6',
    imageUrl: '/watches/rollii.png',
    caption: 'Every second counts. Make it memorable ⏱️',
    likes: 2104,
    comments: 71,
    date: '2 days ago',
    author: 'BestSellerWatch',
  },
  {
    id: '7',
    imageUrl: '/watchBrands/rolex.png',
    caption: 'Precision engineered for perfection 🔧',
    likes: 1876,
    comments: 55,
    date: '3 days ago',
    author: 'BestSellerWatch',
  },
  {
    id: '8',
    imageUrl: '/watchBrands/omega.png',
    caption: 'A legacy of excellence spanning generations 🏆',
    likes: 2987,
    comments: 98,
    date: '3 days ago',
    author: 'BestSellerWatch',
  },
  {
    id: '9',
    imageUrl: '/watchBrands/tissot.png',
    caption: 'Swiss craftsmanship at its finest 🇨🇭',
    likes: 2234,
    comments: 76,
    date: '4 days ago',
    author: 'BestSellerWatch',
  },
];

export function InstagramFeed() {
  const [likedPosts, setLikedPosts] = React.useState<Set<string>>(new Set());
  const [savedPosts, setSavedPosts] = React.useState<Set<string>>(new Set());

  const toggleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const toggleSave = (postId: string) => {
    setSavedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  return (
    <section className="w-full py-8 sm:py-12 lg:py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/20">
            <Instagram className="w-4 h-4 text-pink-600 dark:text-pink-400" />
            <span className="text-sm font-semibold text-pink-700 dark:text-pink-400">
              Follow Us on Instagram
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Our Latest Posts
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Stay connected with our community. Discover the latest watches, behind-the-scenes content, and exclusive previews.
          </p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {mockInstagramPosts.map((post) => (
            <Card 
              key={post.id} 
              className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                  src={post.imageUrl}
                  alt={post.caption}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                  <div className="flex items-center gap-2 text-white">
                    <Heart className="w-6 h-6 fill-white" />
                    <span className="font-semibold">{post.likes.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <MessageCircle className="w-6 h-6 fill-white" />
                    <span className="font-semibold">{post.comments}</span>
                  </div>
                </div>
              </div>

              {/* Post Details */}
              <div className="p-4 space-y-3">
                {/* Author Info */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">
                      {post.author.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{post.author}</p>
                    <p className="text-xs text-muted-foreground">{post.date}</p>
                  </div>
                </div>

                {/* Caption */}
                <p className="text-sm line-clamp-2 leading-relaxed">
                  {post.caption}
                </p>

                {/* Actions */}
                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => toggleLike(post.id)}
                      className="transition-colors hover:text-pink-600"
                      aria-label="Like post"
                    >
                      <Heart
                        className={cn(
                          'w-5 h-5',
                          likedPosts.has(post.id) && 'fill-pink-600 text-pink-600'
                        )}
                      />
                    </button>
                    <button
                      className="transition-colors hover:text-blue-600"
                      aria-label="Comment on post"
                    >
                      <MessageCircle className="w-5 h-5" />
                    </button>
                  </div>
                  <button
                    onClick={() => toggleSave(post.id)}
                    className="transition-colors hover:text-amber-600"
                    aria-label="Save post"
                  >
                    <Bookmark
                      className={cn(
                        'w-5 h-5',
                        savedPosts.has(post.id) && 'fill-amber-600 text-amber-600'
                      )}
                    />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Follow CTA */}
        <div className="mt-8 sm:mt-12 text-center">
          <a
            href="https://instagram.com/bestsellerwatch"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-full font-semibold hover:from-pink-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
          >
            <Instagram className="w-5 h-5" />
            <span>Follow @BestSellerWatch</span>
          </a>
        </div>
      </div>
    </section>
  );
}

