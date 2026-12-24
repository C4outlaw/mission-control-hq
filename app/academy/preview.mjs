import { readFileSync } from "node:fs";
import { join } from "node:path";

export function academy() {
  const read = (file) =>
    readFileSync(join(process.cwd(), "app", "academy", file), "utf8");
  return new Response(
    read("index.html")
      .replace("/*style*/", () => read("academy.css"))
      .replace(
        "/*script*/",
        () =>
          read("lessons.js") +
          "\n" +
          read("workshop.js") +
          "\n" +
          read("academy.js"),
      ),
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=0, must-revalidate",

      },
    },
  );
}
