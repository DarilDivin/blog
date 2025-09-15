import path from "path";
import fs from "fs/promises";
import { z } from "zod";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content");

const PostSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishedAt: z.coerce.string(),
  published: z.boolean().optional().default(false),
});

type Post = z.infer<typeof PostSchema> & {
  slug: string;
  content: string;
};

export const getPosts = async () => {
  // Logic to retrieve posts from the postsDirectory
  const files = await fs.readdir(postsDirectory);
  const fileNames = files.filter((fileName) => fileName.endsWith(".mdx"));

  const posts: Post[] = [];
  for await (const fileName of fileNames) {
    const fullpath = path.join(postsDirectory, fileName);
    const fileContent = await fs.readFile(fullpath, "utf-8");
    const frontMatter = matter(fileContent);
    const safeData = PostSchema.safeParse(frontMatter.data);
    if (!safeData.success) {
      console.error(`Invalid front matter in file: ${fileName}`);
      console.error('Validation errors:');
      safeData.error.issues.forEach((issue) => {
        console.error(`- Field "${issue.path.join('.')}" ${issue.message}`);
      });
      continue;
    }

    if (!safeData.data.published && process.env.NODE_ENV !== "developpement") {
      continue; // Skip unpublished posts
    }

    posts.push({
      ...safeData.data,
      slug: fileName.replace(/^\d+-/, "").replace(".mdx", ""),
      content: frontMatter.content,
    });
  }
  return posts;
};

export const getPost = async (slug: string) => {
  const posts = await getPosts();
  return  posts.find((post) => post.slug === slug);
}
