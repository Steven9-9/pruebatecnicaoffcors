import styles from "../styles/UserCard.module.css";
import fondo from "../assets/fondo.jfif"

export interface User {
  id: number;
  name: string;
  email: string;
  address?: {
    city?: string;
  };
}

interface Props {
  user: User;
}

export default function UserCard({ user }: Props) {

    const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(
        user.name
      )}&background=random&size=128`;
  const name = user.name || "Sin nombre";
  const email = user.email || "Sin correo";
  const city = user.address?.city || "Sin ciudad";

  return (
    
    <article className={styles.card} aria-label={`Usuario ${name}`}>
      
      <div className={styles.content}>
        <div className={styles.cover}
       style={{ backgroundImage: `url(${fondo})` }}
        >
      <img src={avatarUrl} alt={user.name} className={styles.avatar} />
      </div>
      <header className={styles.header}>
        <h2 className={styles.name}>{name}</h2>
      </header>
        <p className={styles.item}>
          <span className={styles.label}>Correo: </span>
          <a className={styles.link} href={`mailto:${email}`}>{email}</a>
        </p>
        <p className={styles.item}>
          <span className={styles.label}>Ciudad: </span>
          <span>{city}</span>
        </p>
      </div>
    </article>
  );
}
