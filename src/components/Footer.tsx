const MEMBERS = [
  { name: "Igor da Silva Ferraz", rm: "RM375303" },
  { name: "Bruna Carla Pereira", rm: "RM374640" },
  { name: "Felipe Henrique de Albuquerque", rm: "RM373300" },
];

const LINKS = [
  { label: "Repositório do site", href: "https://github.com/IgorSFerrazRM375303/english-words-web" },
  { label: "Repositório da API", href: "https://github.com/IgorSFerrazRM375303/english-words-bff" },
  { label: "API pública", href: "https://english-words-bff.vercel.app" },
];

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-10 text-sm text-zinc-600 sm:grid-cols-2 dark:text-zinc-400">
        <div>
          <h2 className="mb-3 font-semibold text-zinc-900 dark:text-zinc-100">Integrantes</h2>
          <ul className="space-y-1">
            {MEMBERS.map((member) => (
              <li key={member.rm}>
                {member.name} <span className="text-zinc-500 dark:text-zinc-400">· {member.rm}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-semibold text-zinc-900 dark:text-zinc-100">Projeto</h2>
          <p className="mb-3">
            Trabalho da disciplina Front-end Engineering, MBA FIAP (turma 11AOJR).
          </p>
          <ul className="space-y-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-indigo-700 underline-offset-4 hover:underline dark:text-indigo-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
