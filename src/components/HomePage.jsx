import { Link } from "react-router-dom";
import { heroImages, pizzas } from "../data/pizzas";

export default function HomePage({
  cart,
  total,
  announcement,
  onAddToCart,
  onRemoveFromCart,
  onOpenModal,
}) {
  return (
    <main className="pagina">
      <section className="hero section-ancora" id="home">
        <div className="hero-texto">
          <p className="hero-etiqueta">Forno aceso, pedido direto, sabor clássico</p>
          <h1>Pizzas com identidade forte e carrinho simples de fechar.</h1>
          <p className="hero-descricao">
            Escolha entre os sabores da casa, revise o pedido no modal e confirme a
            compra sem sair da página.
          </p>
          <div className="hero-acoes">
            <Link to="/#sabores" className="botao-hero botao-hero-primario">
              Ver sabores
            </Link>
            <Link
              to="/#carrinho-container"
              className="botao-hero botao-hero-secundario"
            >
              Ir para o carrinho
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-colagem">
            <img
              src={heroImages.principal}
              alt="Pizza portuguesa em destaque"
              className="imagem-principal"
            />
            <img src={heroImages.secundaria} alt="Pizza de calabresa" />
            <img src={heroImages.terciaria} alt="Pizza de muçarela" />
          </div>
          <div className="hero-painel">
            <p className="painel-etiqueta">Hoje no balcão</p>
            <ul>
              <li>
                <strong>3 sabores</strong>
                <span>seleção direta da casa</span>
              </li>
              <li>
                <strong>Resumo final</strong>
                <span>modal antes da confirmação</span>
              </li>
              <li>
                <strong>Carrinho salvo</strong>
                <span>pedido continua após atualizar</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sabores section-ancora" id="sabores" aria-labelledby="titulo-sabores">
        <div className="topo-secao">
          <p className="secao-etiqueta">Sabores</p>
          <h2 id="titulo-sabores">Seleção da casa</h2>
          <p>
            Cards com preço visível, ingredientes organizados e botão alinhado para
            manter o fluxo de compra consistente.
          </p>
        </div>

        <div className="grade-de-pizzas">
          {pizzas.map((pizza) => (
            <article className="cartao-pizza" key={pizza.id}>
              <div className="topo-cartao">
                <img src={pizza.imagem} alt={pizza.alt} />
                <span className="badge-preco">R$ {pizza.preco}</span>
              </div>
              <div className="conteudo-cartao">
                <h3>{pizza.sabor}</h3>
                <p className="descricao-pizza">{pizza.descricao}</p>
                <p className="detalhe-preco">
                  Preço:{" "}
                  {pizza.preco.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </p>
                <p className="titulo-ingredientes">Ingredientes</p>
                <ul className="lista-ingredientes">
                  {pizza.ingredientes.map((ingrediente) => (
                    <li key={ingrediente}>{ingrediente}</li>
                  ))}
                </ul>
                <div className="rodape-cartao">
                  <button
                    type="button"
                    className="botao-pedir"
                    onClick={() => onAddToCart(pizza)}
                  >
                    Adicionar ao carrinho
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="carrinho-container"
        className="section-ancora"
        aria-labelledby="titulo-carrinho"
      >
        <div className="topo-secao topo-carrinho">
          <div>
            <p className="secao-etiqueta">Carrinho</p>
            <h2 id="titulo-carrinho">Resumo do pedido</h2>
          </div>
          <Link to="/contato" className="link-contato">
            Entrar em Contato
          </Link>
        </div>

        <p id="mensagem-carrinho" className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </p>

        {cart.length === 0 ? (
          <p className="carrinho-vazio">Seu carrinho está vazio.</p>
        ) : (
          <ul id="lista-carrinho" aria-live="polite" aria-relevant="additions removals text">
            {cart.map((item, index) => (
              <li className="item-carrinho" key={`${item.id}-${index}`}>
                <div>
                  <strong>{item.sabor}</strong>
                  <span>
                    {item.preco.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </span>
                </div>
                <button
                  type="button"
                  className="botao-remover"
                  onClick={() => onRemoveFromCart(index)}
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="resumo-carrinho">
          <p id="total">Total: {total}</p>
          {cart.length > 0 ? (
            <button type="button" className="botao-finalizar" onClick={onOpenModal}>
              Finalizar Pedido
            </button>
          ) : null}
        </div>
      </section>
    </main>
  );
}
