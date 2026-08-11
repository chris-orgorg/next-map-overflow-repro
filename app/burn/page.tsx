// A server component that creates a large number of promises per request.
// Each promise is registered by the dev runtime's promise-tracking
// AsyncHook; if its bookkeeping Map never prunes, repeated requests push it
// past V8's Map capacity (~2^24 entries) and `next dev` crashes with
// "RangeError: Map maximum size exceeded".

export const dynamic = "force-dynamic";

const promisesPerRequest = 1_000_000;

export default async function Burn() {
  for (let i = 0; i < promisesPerRequest; i++) {
    await Promise.resolve();
  }
  return (
    <main>
      <p>Created {promisesPerRequest.toLocaleString()} promises.</p>
    </main>
  );
}
