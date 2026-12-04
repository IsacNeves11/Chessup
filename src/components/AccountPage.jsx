import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

function friendlyError(error) {
  const message = String(error?.message || "");

  if (message.toLowerCase().includes("invalid login credentials")) {
    return "E-mail ou senha incorretos.";
  }
  if (message.toLowerCase().includes("email not confirmed")) {
    return "Confirme seu e-mail pelo link enviado antes de entrar.";
  }
  if (message.toLowerCase().includes("already registered")) {
    return "Este e-mail já possui uma conta. Tente entrar.";
  }
  if (message.toLowerCase().includes("password")) {
    return "A senha precisa ter pelo menos 6 caracteres.";
  }
  return message || "Não foi possível concluir a operação. Tente novamente.";
}

function AccountPage() {
  const { user, loading, configured, signUp, signIn, signOut } = useAuth();
  const [mode, setMode] = useState("login");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("success");

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback("");

    if (mode === "register" && displayName.trim().length < 2) {
      setFeedbackType("error");
      setFeedback("Digite seu nome para criar a conta.");
      return;
    }

    setBusy(true);
    try {
      if (mode === "register") {
        const data = await signUp({ displayName, email: email.trim(), password });
        setFeedbackType("success");
        if (data.session) {
          setFeedback("Conta criada! Você já está conectado à Chess Up.");
        } else {
          setFeedback("Cadastro iniciado! Confira sua caixa de e-mail e confirme o endereço para ativar sua conta.");
        }
      } else {
        await signIn({ email: email.trim(), password });
        setFeedbackType("success");
        setFeedback("Login realizado com sucesso.");
      }
      setPassword("");
    } catch (error) {
      setFeedbackType("error");
      setFeedback(friendlyError(error));
    } finally {
      setBusy(false);
    }
  }

  async function handleSignOut() {
    setBusy(true);
    setFeedback("");
    try {
      await signOut();
      setFeedbackType("success");
      setFeedback("Você saiu da sua conta.");
    } catch (error) {
      setFeedbackType("error");
      setFeedback(friendlyError(error));
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <main className="container auth-shell">
        <section className="panel auth-panel"><p>Verificando sua conta...</p></section>
      </main>
    );
  }

  if (!configured) {
    return (
      <main className="container auth-shell">
        <section className="panel auth-panel">
          <span className="section-label">Sua conta Chess Up</span>
          <h1>Cadastro e login</h1>
          <p>O site ainda não recebeu as variáveis de conexão do Supabase. Configure <strong>VITE_SUPABASE_URL</strong> e <strong>VITE_SUPABASE_PUBLISHABLE_KEY</strong> no projeto da Vercel para ativar as contas.</p>
        </section>
      </main>
    );
  }

  if (user) {
    const name = user.user_metadata?.display_name || user.email?.split("@")[0] || "Aluno";

    return (
      <main className="container auth-shell">
        <section className="panel auth-panel">
          <span className="section-label">Área do aluno</span>
          <div className="account-avatar" aria-hidden="true">♟</div>
          <h1>Olá, {name}!</h1>
          <p className="auth-muted">Você está conectado à Chess Up com:</p>
          <p className="account-email">{user.email}</p>
          <p>Suas partidas concluídas serão salvas no seu histórico pessoal.</p>
          <a className="button button-secondary button-full" href="#partidas">Ver meu histórico</a>
          <button className="button button-primary button-full" type="button" onClick={handleSignOut} disabled={busy}>
            {busy ? "Saindo..." : "Sair da conta"}
          </button>
          {feedback && <p className={"auth-feedback " + feedbackType} role="status">{feedback}</p>}
        </section>
      </main>
    );
  }

  return (
    <main className="container auth-shell">
      <section className="panel auth-panel">
        <span className="section-label">Área do aluno</span>
        <h1>{mode === "login" ? "Bem-vindo de volta!" : "Crie sua conta"}</h1>
        <p className="auth-muted">Entre para guardar suas partidas e acompanhar sua evolução no xadrez.</p>

        <div className="auth-tabs" role="tablist" aria-label="Acesso à conta">
          <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? "is-active" : ""} onClick={() => { setMode("login"); setFeedback(""); }}>Entrar</button>
          <button type="button" role="tab" aria-selected={mode === "register"} className={mode === "register" ? "is-active" : ""} onClick={() => { setMode("register"); setFeedback(""); }}>Criar conta</button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <label>
              Nome
              <input className="auth-input" type="text" autoComplete="name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="Seu nome" minLength={2} maxLength={80} required />
            </label>
          )}
          <label>
            E-mail
            <input className="auth-input" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@exemplo.com" required />
          </label>
          <label>
            Senha
            <input className="auth-input" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Pelo menos 6 caracteres" minLength={6} required />
          </label>
          <button className="button button-primary button-full" type="submit" disabled={busy}>
            {busy ? "Aguarde..." : mode === "login" ? "Entrar na Chess Up" : "Criar minha conta"}
          </button>
        </form>

        {feedback && <p className={"auth-feedback " + feedbackType} role="status">{feedback}</p>}
        <p className="auth-footnote">Se a confirmação de e-mail estiver ativada, será necessário clicar no link enviado antes do primeiro login.</p>
      </section>
    </main>
  );
}

export default AccountPage;
