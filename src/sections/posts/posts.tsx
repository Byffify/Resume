import type { Post } from "../../content/index.ts";
import { CvRow, DraftLabel, formatDay, SectionFrame, TextLink } from "../../shell/index.ts";

function PostRow({ post }: { post: Post }) {
  return (
    <article>
      <CvRow gutter={<time dateTime={post.date}>{formatDay(post.date)}</time>} gutterOnMobile gutterOffset="title">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h3 className="text-lg leading-[1.35] font-semibold">{post.title}</h3>
            <DraftLabel status={post.status} />
          </div>
          <p className="text-base leading-normal">{post.excerpt}</p>
          {post.href !== null && (
            <div className="text-sm">
              <TextLink href={post.href}>
                Read post
                <span className="sr-only">: {post.title}</span>{" "}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </TextLink>
            </div>
          )}
        </div>
      </CvRow>
    </article>
  );
}

export function Posts({ posts }: { posts: Post[] }) {
  return (
    <SectionFrame id="posts">
      <div className="flex flex-col gap-8 md:gap-10">
        {posts.map((post) => (
          <PostRow key={post.slug} post={post} />
        ))}
      </div>
    </SectionFrame>
  );
}
