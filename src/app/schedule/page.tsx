"use client";

import { useUser } from "@clerk/nextjs";
import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

// Define a type for the post for type safety
type Post = {
  id: string;
  content: string;
  status: string;
  scheduled_at: string;
  social_platform: string;
};

export default function SchedulePage() {
  const { user } = useUser();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      if (!user) return;

      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("posts")
          .select("*")
          .eq("user_id", user.id);

        if (error) {
          throw error;
        }

        setPosts(data || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, [user]);

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>;
  }

  if (error) {
    return <div className="container mx-auto px-4 py-8">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Schedule Posts</h1>
      <div className="space-y-4">
        {posts.length > 0 ? (
          posts.map((post) => (
            <div key={post.id} className="p-4 border rounded-lg">
              <p className="font-semibold">{post.social_platform}</p>
              <p>{post.content}</p>
              <div className="text-sm text-gray-500 mt-2">
                Status: {post.status} | Scheduled for: {new Date(post.scheduled_at).toLocaleString()}
              </div>
            </div>
          ))
        ) : (
          <p>You have no posts to schedule yet.</p>
        )}
      </div>
    </div>
  );
}
