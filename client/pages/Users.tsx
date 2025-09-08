import { useEffect, useState } from "react";

type User = { id: string | null; name: string; email: string; status: string };

export default function Users() {
  const [users, setUsers] = useState<User[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let abort = false;
    (async () => {
      try {
        const res = await fetch("/api/users");
        const json = await res.json();
        if (!abort) {
          if (json.ok) setUsers(json.users as User[]);
          else setError(json.message || "Failed");
        }
      } catch (e: any) {
        if (!abort) setError(e.message || "Network error");
      }
    })();
    return () => { abort = true; };
  }, []);

  return (
    <section className="min-h-screen px-4 py-10 md:px-8">
      <h2 className="mb-6 text-3xl font-unifraktur text-gold">Users</h2>
      {error && <div className="mb-4 rounded-md border border-red-500/40 bg-black/60 p-3 text-red-300">{error}</div>}
      {!users && !error && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-xl bg-black/40" />
          ))}
        </div>
      )}
      {users && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((u) => (
            <article key={u.id ?? u.email} className="rounded-xl border border-gold/20 bg-black/60 p-4 shadow-fog backdrop-blur-xs">
              <h3 className="text-lg font-unifraktur text-gold">{u.name}</h3>
              <p className="mt-1 text-sm text-gray-300">{u.email}</p>
              <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs ${u.status === "verified" ? "bg-gold text-black" : "bg-black/40 text-gray-300 border border-gold/20"}`}>
                {u.status}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
