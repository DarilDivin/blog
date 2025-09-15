import { getPost } from '@/lib/posts';

export default async function PostPage() {


return (
    <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
        <p className="text-lg text-muted-foreground mb-4">
            The post could not be found.
        </p>
        <a 
            href="/" 
            className="text-primary hover:underline"
        >
            Back to all posts
        </a>
    </div>
);
}