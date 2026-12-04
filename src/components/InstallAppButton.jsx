import { useEffect, useState } from "react";

function InstallAppButton() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [installed, setInstalled] = useState(
    () => window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true
  );
  const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent);

  useEffect(() => {
    const onBeforeInstall = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setHelpOpen(false);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!installPrompt) {
      setHelpOpen(true);
      return;
    }

    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }

  if (installed) return null;

  return (
    <>
      <button className="nav-install" type="button" onClick={install}>
        <span aria-hidden="true">↓</span><span>Instalar app</span>
      </button>

      {helpOpen && (
        <div className="install-help" role="dialog" aria-modal="true" aria-labelledby="install-help-title">
          <div className="install-help-card">
            <button className="install-help-close" type="button" onClick={() => setHelpOpen(false)} aria-label="Fechar">×</button>
            <span className="install-help-icon" aria-hidden="true">♟</span>
            <h2 id="install-help-title">Instalar a Chess Up</h2>
            {isIOS ? (
              <p>No iPhone ou iPad, toque em <strong>Compartilhar</strong> no Safari e escolha <strong>Adicionar à Tela de Início</strong>.</p>
            ) : (
              <p>Abra o menu do navegador (⋮ ou ⋯) e escolha <strong>Instalar Chess Up</strong> ou <strong>Adicionar à tela inicial</strong>.</p>
            )}
            <button className="button button-primary" type="button" onClick={() => setHelpOpen(false)}>Entendi</button>
          </div>
        </div>
      )}
    </>
  );
}

export default InstallAppButton;
