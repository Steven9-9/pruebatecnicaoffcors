import { useEffect, useMemo, useState } from "react";
import styles from "./styles/App.module.css";
import UserCard from "./components/UserCard";
import type { User } from "./components/UserCard";
import logo from "./assets/logo.png";



const API_URL = "https://jsonplaceholder.typicode.com/users";

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(API_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: User[] = await res.json();
        setUsers(data);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Error al cargar usuarios. Intenta de nuevo.");
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
    return () => controller.abort();
  }, []);

  // Filtrado case-insensitive en tiempo real
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(u => u.name?.toLowerCase().includes(q));
  }, [users, query]);

  return (
    <>
      


      <div className={styles.app}>
      <img src={logo} alt="Logo" className={styles.logo} />
        <header className={styles.header}>
          <h1 className={styles.title}>Directorio de Usuarios</h1>
          <label className={styles.searchLabel}>
            <span className={styles.visuallyHidden}>Buscar por nombre</span>
            <input
              className={styles.searchInput}
              type="text"
              placeholder="Buscar por nombre..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Buscar por nombre"
            />
          </label>
        </header>

        <main className={styles.main}>
          {loading && <div className={styles.status}>Cargando...</div>}
          {error && !loading && <div className={styles.error}>{error}</div>}

          {!loading && !error && (
            filtered.length === 0 ? (
              <div className={styles.empty}>No hay resultados para “{query}”.</div>
            ) : (
              <section
                className={styles.grid}
                aria-live="polite"
                aria-busy={loading ? "true" : "false"}
              >
                {filtered.map((user) => (
                  <UserCard key={user.id} user={user} />
                ))}
              </section>
            )
          )}
        </main>
      </div>
    </>
  );
}
