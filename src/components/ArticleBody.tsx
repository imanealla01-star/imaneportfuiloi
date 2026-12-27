import type { BlogPost } from "@/data/blog-posts";

export default function ArticleBody({ post }: { post: BlogPost }) {
  const blocks = post.content ?? [{ type: "p" as const, text: post.excerpt }];

  return (
    <div className="flex flex-col gap-6 text-gray-700 text-lg leading-relaxed">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={i}
                className="pt-4 text-2xl md:text-3xl font-heading font-semibold text-navy text-balance"
              >
                {block.text}
              </h2>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="my-2 py-6 px-8 rounded-2xl bg-ocean-light font-heading italic text-xl md:text-2xl text-deep-ocean text-pretty"
              >
                {`« ${block.text} »`}
              </blockquote>
            );
          case "list":
            return (
              <ul key={i} className="flex flex-col gap-3 pl-6 list-disc marker:text-ocean">
                {block.items?.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          default:
            return (
              <p key={i} className="text-pretty">
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}
