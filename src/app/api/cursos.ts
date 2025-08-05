type nome = {
  id: number;
  slug: string;
  nome: string;
  descricao: string;
  total_aulas: number;
  total_horas: number;
};

type descricao = {
  id: number;
  slug: string;
  nome: string;
  descricao: string;
  total_aulas: number;
  total_horas: number;
  aulas: any[];
};

type viewCurso = {
  id: number;
  slug: string;
  nome: string[];
  descricao: string;
  curso_id: number;
  tempo: number;
  ordem: number;
};

export default async function Pagecurso(): Promise<nome[]> {
  const response = await fetch(`https://api.origamid.online/cursos`, {
    cache: 'no-store',
  });
  const data = (await response.json()) as nome[];

  return data;
}

export async function Descricao(nome: string): Promise<descricao> {
  const response = await fetch(`https://api.origamid.online/cursos/${nome}`, {
    cache: 'no-store',
  });
  const data = (await response.json()) as descricao;

  return data;
}

export async function Viewcurso(
  nome: string,
  slug: string,
): Promise<viewCurso> {
  const response = await fetch(
    `https://api.origamid.online/cursos/${nome}/${slug}`,
    {
      cache: 'no-store',
    },
  );
  const data = (await response.json()) as viewCurso;

  return data;
}
