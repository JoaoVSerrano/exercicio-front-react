import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import ContactPage from "./components/ContactPage";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HomePage from "./components/HomePage";

const STORAGE_KEY = "carrinho-pizzaria-fatec";

function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      window.requestAnimationFrame(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, location.hash]);

  return null;
}

export default function App() {
  const location = useLocation();
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Erro ao ler carrinho salvo:", error);
      return [];
    }
  });
  const [announcement, setAnnouncement] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    document.title =
      location.pathname === "/contato"
        ? "Contato - Pizzaria Fatec"
        : "Pizzaria Fatec React";
  }, [location.pathname]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    document.body.classList.toggle("modal-aberto", modalOpen);
    return () => {
      document.body.classList.remove("modal-aberto");
    };
  }, [modalOpen]);

  useEffect(() => {
    if (!toastMessage) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setToastMessage("");
    }, 4000);

    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  useEffect(() => {
    if (location.pathname !== "/") {
      setModalOpen(false);
    }
  }, [location.pathname]);

  const total = formatCurrency(
    cart.reduce((sum, item) => sum + Number(item.preco || 0), 0)
  );

  const cartSummary = cart.reduce((summary, item) => {
    const current = summary[item.sabor] || { quantidade: 0, subtotal: 0 };
    summary[item.sabor] = {
      quantidade: current.quantidade + 1,
      subtotal: current.subtotal + item.preco,
    };
    return summary;
  }, {});

  function announce(message) {
    setAnnouncement(message);
  }

  function addToCart(pizza) {
    const nextCart = [...cart, { id: pizza.id, sabor: pizza.sabor, preco: pizza.preco }];
    const nextTotal = nextCart.reduce((sum, item) => sum + item.preco, 0);

    setCart(nextCart);
    announce(
      `${pizza.sabor} adicionada ao carrinho. ${nextCart.length} item(ns) no carrinho. Total atual ${formatCurrency(
        nextTotal
      )}.`
    );
  }

  function removeFromCart(index) {
    const item = cart[index];
    const nextCart = cart.filter((_, itemIndex) => itemIndex !== index);

    setCart(nextCart);

    if (item) {
      announce(
        `${item.sabor} removida do carrinho. ${nextCart.length} item(ns) restantes.`
      );
    }
  }

  function openModal() {
    if (cart.length === 0) {
      announce("O carrinho está vazio.");
      return;
    }

    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
  }

  async function notifyOrder(itemCount, totalValue) {
    const title = "Compra confirmada";
    const body = `Seu pedido com ${itemCount} pizza(s), total de ${formatCurrency(
      totalValue
    )}, foi efetuado com sucesso.`;

    setToastMessage(body);

    if (!("Notification" in window) || !window.isSecureContext) {
      announce(`${title}. ${body}`);
      return;
    }

    try {
      let permission = Notification.permission;

      if (permission === "default") {
        permission = await Notification.requestPermission();
      }

      if (permission === "granted") {
        new Notification(title, {
          body,
          tag: "pedido-pizzaria-fatec",
        });
        return;
      }
    } catch (error) {
      console.error("Erro ao enviar notificacao do navegador:", error);
    }

    announce(`${title}. ${body}`);
  }

  async function confirmOrder() {
    const itemCount = cart.length;
    const totalValue = cart.reduce((sum, item) => sum + item.preco, 0);

    setCart([]);
    setModalOpen(false);
    announce(`Pedido confirmado com ${itemCount} item(ns). Carrinho esvaziado.`);
    await notifyOrder(itemCount, totalValue);
  }

  return (
    <div className="app-shell">
      <ScrollManager />
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              cart={cart}
              total={total}
              announcement={announcement}
              onAddToCart={addToCart}
              onRemoveFromCart={removeFromCart}
              onOpenModal={openModal}
            />
          }
        />
        <Route path="/contato" element={<ContactPage />} />
      </Routes>

      {modalOpen ? (
        <div className="modal" onClick={closeModal}>
          <div
            className="modal-conteudo"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-titulo"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="botao-fechar-modal"
              aria-label="Fechar modal"
              onClick={closeModal}
            >
              X
            </button>
            <p className="secao-etiqueta">Confirmação</p>
            <h2 id="modal-titulo">Resumo do Pedido</h2>
            <ul className="modal-lista">
              {Object.entries(cartSummary).map(([flavor, data]) => (
                <li key={flavor}>
                  {flavor} x{data.quantidade} - {formatCurrency(data.subtotal)}
                </li>
              ))}
            </ul>
            <p className="modal-info">Quantidade total: {cart.length}</p>
            <p className="modal-info">Soma final: {total}</p>
            <div className="acoes-modal">
              <button type="button" className="botao-secundario" onClick={closeModal}>
                Fechar Modal
              </button>
              <button type="button" className="botao-confirmar" onClick={confirmOrder}>
                Confirmar
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {toastMessage ? (
        <div className="toast-compra" aria-live="polite">
          {toastMessage}
        </div>
      ) : null}

      <Footer />
    </div>
  );
}
