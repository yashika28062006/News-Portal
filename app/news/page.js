export const revalidate = 60; // re-generate every 60 seconds

async function getNews() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  return res.json();
}

export default async function NewsPage() {
  const news = await getNews();
  console.log("Rendered with ISR");

  return (
    <main>
      <h1>Latest News</h1>
      {news.slice(0, 5).map(item => (
        <p key={item.id}>{item.title}</p>
      ))}
    </main>
  );
}