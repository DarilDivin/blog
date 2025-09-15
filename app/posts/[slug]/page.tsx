import { getPost } from '@/lib/posts';
import { notFound } from 'next/navigation';
import { Mdx } from '@/features/mdx/Mdx';

export default async function PostPage(props: { params: { slug: string } }) {
    const params = await props.params;
  const post = await getPost(params.slug);

  if (!post) {  
    notFound();
  }

  return (
    <div className="prose prose-sm lg:prose-lg mx-auto">
      <h1>{post.title}</h1>
      <p className="text-sm text-muted-foreground">
        {new Date(post.publishedAt).toLocaleDateString()}
      </p>
      <Mdx>{post.content}</Mdx>
    </div>
  );
}