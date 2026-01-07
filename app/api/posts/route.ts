import { getPosts, addPost } from "../../lib/posts";

export async function GET() {
  return Response.json(getPosts());
}

export async function POST(req: Request) {
  const data = await req.json();
  addPost(data);
  return Response.json({ ok: true });
}