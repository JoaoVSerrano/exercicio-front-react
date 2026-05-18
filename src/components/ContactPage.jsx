import { useState } from "react";

const initialValues = {
  nome: "",
  email: "",
  mensagem: "",
};

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function obterErros(values) {
  const erros = {
    nome: "",
    email: "",
    mensagem: "",
  };

  if (!values.nome.trim()) {
    erros.nome = "Informe seu nome.";
  }

  if (!values.email.trim()) {
    erros.email = "Informe seu e-mail.";
  } else if (!validarEmail(values.email.trim())) {
    erros.email = "Digite um e-mail valido, como nome@exemplo.com.";
  }

  if (!values.mensagem.trim()) {
    erros.mensagem = "Escreva sua mensagem.";
  } else if (values.mensagem.trim().length < 10) {
    erros.mensagem = `A mensagem precisa ter pelo menos 10 caracteres. Atualmente: ${values.mensagem.trim().length}.`;
  }

  return erros;
}

export default function ContactPage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState(initialValues);
  const [touched, setTouched] = useState({
    nome: false,
    email: false,
    mensagem: false,
  });
  const [showSuccess, setShowSuccess] = useState(false);

  function updateField(field, value) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    setShowSuccess(false);

    if (touched[field]) {
      setErrors(obterErros(nextValues));
    }
  }

  function handleBlur(field) {
    const nextTouched = { ...touched, [field]: true };
    setTouched(nextTouched);
    setErrors(obterErros(values));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextTouched = {
      nome: true,
      email: true,
      mensagem: true,
    };
    const nextErrors = obterErros(values);
    const hasErrors = Object.values(nextErrors).some(Boolean);

    setTouched(nextTouched);
    setErrors(nextErrors);
    setShowSuccess(false);

    if (hasErrors) {
      const firstFieldWithError = ["nome", "email", "mensagem"].find(
        (field) => nextErrors[field]
      );

      if (firstFieldWithError) {
        document.getElementById(firstFieldWithError)?.focus();
      }

      return;
    }

    setValues(initialValues);
    setErrors(initialValues);
    setTouched({
      nome: false,
      email: false,
      mensagem: false,
    });
    setShowSuccess(true);
  }

  function handleReset() {
    setValues(initialValues);
    setErrors(initialValues);
    setTouched({
      nome: false,
      email: false,
      mensagem: false,
    });
    setShowSuccess(false);
  }

  return (
    <main className="pagina contato-main">
      <section className="contato-container">
        <p className="secao-etiqueta">Contato</p>
        <h2>Entre em Contato</h2>
        <p className="descricao-contato">
          Preencha o formulário abaixo. Todos os campos são obrigatórios.
        </p>

        <div
          className={`sucesso-mensagem${showSuccess ? " ativa" : ""}`}
          aria-live="polite"
          aria-atomic="true"
        >
          Mensagem enviada com sucesso. Responderemos em breve.
        </div>

        <form onSubmit={handleSubmit} onReset={handleReset} noValidate>
          <div className={`form-group${errors.nome ? " erro" : ""}`}>
            <label htmlFor="nome">Nome</label>
            <input
              type="text"
              id="nome"
              name="nome"
              placeholder="Digite seu nome completo"
              autoComplete="name"
              value={values.nome}
              onChange={(event) => updateField("nome", event.target.value)}
              onBlur={() => handleBlur("nome")}
              aria-describedby="erro-nome"
              aria-invalid={errors.nome ? "true" : "false"}
            />
            <div className={`mensagem-erro${errors.nome ? " ativa" : ""}`} id="erro-nome" aria-live="polite">
              {errors.nome}
            </div>
          </div>

          <div className={`form-group${errors.email ? " erro" : ""}`}>
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="seu.email@exemplo.com"
              autoComplete="email"
              inputMode="email"
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              onBlur={() => handleBlur("email")}
              aria-describedby="erro-email"
              aria-invalid={errors.email ? "true" : "false"}
            />
            <div
              className={`mensagem-erro${errors.email ? " ativa" : ""}`}
              id="erro-email"
              aria-live="polite"
            >
              {errors.email}
            </div>
          </div>

          <div className={`form-group${errors.mensagem ? " erro" : ""}`}>
            <label htmlFor="mensagem">Mensagem</label>
            <textarea
              id="mensagem"
              name="mensagem"
              placeholder="Digite sua mensagem com pelo menos 10 caracteres"
              rows="6"
              value={values.mensagem}
              onChange={(event) => updateField("mensagem", event.target.value)}
              onBlur={() => handleBlur("mensagem")}
              aria-describedby="ajuda-mensagem erro-mensagem"
              aria-invalid={errors.mensagem ? "true" : "false"}
            />
            <p className="texto-ajuda" id="ajuda-mensagem">
              Mínimo de 10 caracteres.
            </p>
            <div
              className={`mensagem-erro${errors.mensagem ? " ativa" : ""}`}
              id="erro-mensagem"
              aria-live="polite"
            >
              {errors.mensagem}
            </div>
          </div>

          <div className="botoes-formulario">
            <button type="submit" className="botao-enviar">
              Enviar Mensagem
            </button>
            <button type="reset" className="botao-limpar">
              Limpar Campos
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
