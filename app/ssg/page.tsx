import { PostT } from '@/types/post-type';

export default async function SSGPage() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    cache: 'force-cache',
  });

  const posts = await res.json();

  return (
    <div>
      <h1>SSR Rendering</h1>
      {posts.slice(0, 5).map((post: PostT) => {
        return <div key={post.id}>{post.title}</div>;
      })}
    </div>
  );
}
