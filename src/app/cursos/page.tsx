import styles from './page.module.css';
import Pagecurso from '../api/cursos';
import Link from 'next/link';

export default async function cursos() {
  const cursos = await Pagecurso();

  return (
    <div className={styles.container}>
      <h1> Se torne um programador brabo! </h1>
      <p> Escolha abaixo um dos cursos desejados </p>

      <div className={styles.botoes}>
        {cursos.map((cursos) => (
          <li key={cursos.id}>
            <Link href={`/cursos/${cursos.slug}`}>
              <h1> {cursos.nome} </h1>
            </Link>
          </li>
        ))}
      </div>
    </div>
  );
}
