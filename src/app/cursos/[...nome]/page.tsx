import { Descricao, Viewcurso } from '@/app/api/cursos';
import Link from 'next/link';
import styles from './description.module.css';

type Pageparams = {
  params: {
    nome: string[];
  };
};

export default async function page({ params }: Pageparams) {
  const [cursosslug, aulasslug] = params.nome;

  if (!aulasslug) {
    const descricao = await Descricao(cursosslug);

    return (
      <main className={styles.container1}>
        <h1>{descricao.nome} </h1>
        <p>{descricao.descricao}</p>
        <p> Total de aulas: {descricao.total_aulas} Aulas</p>
        <p> Total de horas: {descricao.total_horas} Horas </p>

        <h2 style={{ color: 'white' }}> Aulas </h2>
        {descricao.aulas?.map((aulas) => (
          <div key={aulas.id} className={styles.container2}>
            <p> {aulas.nome}</p>
            <p> {aulas.descricao}</p>
            <p> {aulas.tempo} Horas </p>
            <Link
              href={`/cursos/${params.nome}/${aulas.slug.replace(/ /g, '-')}`}
            >
              Acessar
            </Link>
          </div>
        ))}
      </main>
    );
  } else {
    const aulas = await Viewcurso(cursosslug, aulasslug);
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <h1> {aulas.nome} </h1>
        <h2> {aulas.descricao}</h2>
        <p> Aula: {aulas.ordem} </p>
        <p> Duração: {aulas.tempo} Horas</p>
      </div>
    );
  }
}
