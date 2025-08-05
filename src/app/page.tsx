import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <h1> Acesse os cursos por aqui! </h1>
      <Link href={'/cursos'} className={styles.link}>
      <p> Clique aqui </p>
      </Link>
    </div>
  );
}
