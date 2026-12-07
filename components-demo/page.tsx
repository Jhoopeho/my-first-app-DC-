import LikeButton from "./like-button";

export default function ComponentsDemoPage() {
  console.log("Server Component rendered");

  return (
    <main className="p-8">
      <h1>Server vs Client</h1>
      <p>Node version: {process.version}</p>
      <LikeButton />
    </main>
  );
}
