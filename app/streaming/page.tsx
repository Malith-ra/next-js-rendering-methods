import { PostT } from '@/types/post-type';

async function Posts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await res.json();

  return posts
    .slice(0, 5)
    .map((post: PostT) => <p key={post.id}>{post.title}</p>);
}

export default function Page() {
  return (
    <div>
      <h1>Streaming Rendering</h1>
      <Posts />
    </div>
  );
}
