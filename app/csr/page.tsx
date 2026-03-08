'use client';

import { PostT } from '@/types/post-type';
import { useEffect, useState } from 'react';

export default function CSRPage() {
  const [posts, setPosts] = useState<PostT[]>([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => res.json())
      .then((data) => setPosts(data.slice(0, 5)));
  }, []);

  return (
    <div>
      <h1>CSR Rendering</h1>
      {posts.map((post: PostT) => {
        return <div key={post.id}>{post.title}</div>;
      })}
    </div>
  );
}
