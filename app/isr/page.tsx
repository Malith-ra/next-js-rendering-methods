import { PostT } from '@/types/post-type';

export const revalidate = 10;

export default async function ISRPage() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {});
  console.log('ISRPage: Fetching posts...', res);

  const posts = await res.json();

  return (
    <div>
      <h1>ISR Rendering</h1>
      {posts.slice(0, 5).map((post: PostT) => {
        return <div key={post.id}>{post.title}</div>;
      })}
    </div>
  );
}
