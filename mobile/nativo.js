// Parte do Mural que só existe no app Android: botão voltar e exportação do backup.
(() => {
  const { registerPlugin } = window.capacitorExports;
  const App = registerPlugin("App"), Filesystem = registerPlugin("Filesystem"), Share = registerPlugin("Share");
  const $ = id => document.getElementById(id);

  const AVISO = {
    pt: "Tudo fica salvo neste aparelho. Exporte um backup de vez em quando para não perder nada.",
    en: "Everything is saved on this device. Export a backup now and then so you don't lose anything.",
    es: "Todo se guarda en este dispositivo. Exporta una copia de vez en cuando para no perder nada.",
    fr: "Tout est enregistré sur cet appareil. Exportez une sauvegarde de temps en temps pour ne rien perdre.",
    de: "Alles wird auf diesem Gerät gespeichert. Exportiere ab und zu ein Backup, damit nichts verloren geht.",
    it: "Tutto viene salvato su questo dispositivo. Esporta un backup ogni tanto per non perdere nulla.",
    ar: "يُحفظ كل شيء على هذا الجهاز. صدِّر نسخة احتياطية من حين لآخر حتى لا تفقد شيئًا.",
    ru: "Всё хранится на этом устройстве. Время от времени экспортируйте резервную копию, чтобы ничего не потерять.",
    tr: "Her şey bu cihazda saklanır. Hiçbir şey kaybetmemek için ara sıra yedek dışa aktarın.",
    hi: "सब कुछ इसी डिवाइस पर सेव होता है। कुछ न खोए, इसलिए समय-समय पर बैकअप एक्सपोर्ट करें।",
    zh: "所有内容都保存在此设备上。请不时导出备份，以免丢失。",
    ja: "すべてこの端末に保存されます。データを失わないよう、ときどきバックアップを書き出してください。",
  };
  window.muralAviso = lang => AVISO[lang] || AVISO.en;

  // Voltar: fecha o que estiver aberto; no quadro limpo, manda o app para segundo plano.
  App.addListener("backButton", () => {
    if (!$("addMenu").hidden) { $("addMenu").hidden = true; $("fab").setAttribute("aria-expanded", "false"); return; }
    const busca = $("searchBox").classList.contains("open");
    if (!$("modal").hidden || $("drawer").classList.contains("open")) {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    } else if (busca) $("btnSearch").click();
    else if ($("search").value) document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    else App.minimizeApp();
  });

  // Ícones da barra de status claros nos temas escuros e escuros nos claros.
  const SystemBars = registerPlugin("SystemBars");
  const barras = () => {
    const [r, g, b] = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g).map(Number);
    SystemBars.setStyle({ style: r * 0.3 + g * 0.59 + b * 0.11 < 128 ? "DARK" : "LIGHT" }).catch(console.error);
  };
  const barrasDepois = () => requestAnimationFrame(barras);
  document.addEventListener("DOMContentLoaded", barrasDepois);
  new MutationObserver(barrasDepois).observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema", "data-theme"] });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", barrasDepois);

  // O WebView não baixa arquivos blob: grava o backup e abre o compartilhar do Android.
  const clicar = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (!this.download || !this.href.startsWith("blob:")) return clicar.call(this);
    const nome = this.download;
    fetch(this.href).then(r => r.text())
      .then(data => Filesystem.writeFile({ path: nome, data, directory: "CACHE", encoding: "utf8" }))
      .then(({ uri }) => Share.share({ title: nome, files: [uri] }))
      .catch(e => { if (!/cancel/i.test(e?.message || "")) { console.error(e); alert("Backup: " + (e?.message || e)); } });
  };
})();
