export const dynamic = 'force-dynamic';

async function getData() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
    cache: 'no-store',
  });
  return res.json();
}

export default async function Dashboard() {
  const data = await getData();
  console.log("Rendered on EVERY REQUEST");

  return (
    <main>
      <h1>Dashboard</h1>
      <p>{data.title}</p>
    </main>
  );
}
