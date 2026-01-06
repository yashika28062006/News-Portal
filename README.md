Advanced Data Fetching in Next.js App Router

Static, Dynamic, and Hybrid Rendering

Objective

The objective of this project is to understand and implement Static Rendering (SSG), Dynamic Rendering (SSR), and Hybrid Rendering (ISR) using the Next.js App Router.
This project demonstrates how different rendering strategies impact performance, scalability, and data freshness, and when each approach should be used in real-world applications.

Rendering Modes Implemented
1. Static Rendering (SSG)

Page: /about

Implementation Used:

export const revalidate = false;


Explanation:
This page is generated at build time and served as static HTML. It does not change unless the app is rebuilt.

Why Static Rendering was chosen:
The content on this page is informational and does not change frequently.

Benefits:

Extremely fast load times

No server computation after build

Highly scalable and cost-effective

Use Cases:

About pages

Blogs

Marketing and documentation pages

2. Dynamic Rendering (SSR)

Page: /dashboard

Implementation Used:

export const dynamic = 'force-dynamic';

fetch(url, { cache: 'no-store' });


Explanation:
This page is rendered on every request and fetches live data from the server.

Why Dynamic Rendering was chosen:
The dashboard requires real-time or user-specific data that must always be up to date.

Benefits:

Always shows the latest data

Ideal for authenticated or personalized pages

Trade-offs:

Slower compared to static pages

Increased server load and hosting cost

Use Cases:

User dashboards

Analytics pages

Admin panels

3. Hybrid Rendering (ISR)

Page: /news

Implementation Used:

export const revalidate = 60;


Explanation:
This page is statically generated but automatically revalidated every 60 seconds using Incremental Static Regeneration (ISR).

Why Hybrid Rendering was chosen:
The content changes frequently but does not require real-time updates on every request.

Benefits:

Fast page loads

Periodically updated content

Lower cost than full SSR

Use Cases:

News pages

Event listings

Product catalogs

How Caching and Revalidation Improve Performance

Static Rendering (SSG): Eliminates server work after build, giving the best performance.

Dynamic Rendering (SSR): Ensures data freshness but increases server usage.

Hybrid Rendering (ISR): Balances speed and freshness by updating pages automatically at intervals.

Using the correct caching and revalidation strategy improves user experience while reducing infrastructure cost.

Evidence of Rendering Behavior

Console logs and browser DevTools were used to verify rendering behavior:

Static pages render at build time

Dynamic pages render on every request

Hybrid pages re-render based on the revalidation interval

(Screenshots/logs are included in the repository.)

Case Study: “The News Portal That Felt Outdated”
Problem

DailyEdge, a news platform, used static rendering for its homepage. While the page loaded very fast, the “Breaking News” section often showed outdated headlines.

Switching all pages to server-side rendering fixed freshness issues but resulted in:

Slower page loads

Higher server and hosting costs

Balanced Solution Using Next.js App Router
Page Type	Rendering Strategy	Reason
Breaking News	Hybrid (ISR – revalidate every 30s)	Keeps content fresh without SSR cost
Articles	Static (SSG)	Content rarely changes
User Dashboard	Dynamic (SSR)	Requires real-time personalized data

This approach provides fast performance, fresh content, and reduced infrastructure cost.

Reflection on Trade-offs

Question:
What would change if the app had 10x more users? Would SSR still be used everywhere?

Answer:
With significantly more users, using SSR everywhere would increase server load and costs. Static rendering and ISR would be preferred for most pages to improve scalability and performance. SSR would be limited only to pages that truly require real-time or user-specific data.

Answer to the Key Question

How does choosing between static, dynamic, and hybrid rendering affect performance, scalability, and data freshness in a Next.js application?

Static rendering provides the best performance and scalability but can result in outdated data. Dynamic rendering ensures real-time freshness but increases latency and server cost. Hybrid rendering using ISR offers a balanced approach by delivering fast static pages while keeping content updated periodically. Choosing the right strategy for each page ensures optimal performance, scalability, and user experience.

Video Demonstration

A 3–5 minute video walkthrough demonstrates:

Static, dynamic, and hybrid rendering in the app

App Router data fetching behavior

Build-time vs request-time rendering

Impact on speed, cost, and scalability



Conclusion

This project shows how Next.js App Router enables flexible rendering strategies. By combining static, dynamic, and hybrid rendering appropriately, applications can achieve high performance, scalability, and data freshness while controlling infrastructure costs.