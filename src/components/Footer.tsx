export function Footer() {
  return (
    <footer className="bg-[#0C0D10] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#"
              className="font-display text-2xl font-bold tracking-tight text-[#F4F5F7]"
            >
              VÉRTICE
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#8D939E]">
              Clube de força, condicionamento metabólico e mobilidade. Inauguração em Pinheiros, São Paulo.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#F4F5F7] uppercase">
                Navegação
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#8D939E]">
                <li>
                  <a href="#modalidades" className="hover:text-[#F4F5F7] transition-colors">
                    Modalidades
                  </a>
                </li>
                <li>
                  <a href="#horarios" className="hover:text-[#F4F5F7] transition-colors">
                    Horários
                  </a>
                </li>
                <li>
                  <a href="#planos" className="hover:text-[#F4F5F7] transition-colors">
                    Planos
                  </a>
                </li>
                <li>
                  <a href="#experimental" className="hover:text-[#F4F5F7] transition-colors">
                    Aula Experimental
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#F4F5F7] uppercase">
                Funcionamento
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#8D939E] tabular-nums">
                <li>Seg. a Sex.: 06h00 – 22h00</li>
                <li>Sábados: 07h30 – 14h00</li>
                <li>Domingos: Fechado</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold tracking-wider text-[#F4F5F7] uppercase">
                Unidade Pinheiros
              </h3>
              <address className="mt-3 space-y-2 text-sm not-italic text-[#8D939E]">
                <p>Rua dos Pinheiros, 842</p>
                <p>São Paulo — SP</p>
                <p>
                  <a
                    href="mailto:contato@verticeclube.com.br"
                    className="hover:text-[#F4F5F7] transition-colors"
                  >
                    contato@verticeclube.com.br
                  </a>
                </p>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2027 VÉRTICE Treinamento Ltda. Todos os direitos reservados.</p>
          <p>Pré-venda oficial · Vagas limitadas por turma</p>
        </div>
      </div>
    </footer>
  );
}
