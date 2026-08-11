export default function Home() {
  return (
    <main>
      <h1>next dev async_hooks Map overflow repro</h1>
      <p>
        Hit <code>/burn</code> repeatedly (see README) until the dev server
        crashes with <code>RangeError: Map maximum size exceeded</code>.
      </p>
    </main>
  );
}
