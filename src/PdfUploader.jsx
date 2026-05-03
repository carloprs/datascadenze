import { useState, useRef } from "react";

const C={bg:"#0c0e14",card:"#13151f",bor:"#1e2235",gr:"#22c55e",rd:"#ef4444",or:"#f97316",bl:"#3b82f6",tx:"#e2ddd6",mt:"#6b7280"};
const mono="'IBM Plex Mono',monospace";

// Estrae testo da PDF usando PDF.js caricato via CDN
async function estraiTestoDaPDF(arrayBuffer) {
  // Carica PDF.js se non disponibile
  if (!window.pdfjsLib) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      script.onload = () => {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        resolve();
      };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let testo = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();

    // Raggruppa per riga (coordinata Y)
    const righe = {};
    content.items.forEach(item => {
      const y = Math.round(item.transform[5]);
      if (!righe[y]) righe[y] = [];
      righe[y].push({ x: item.transform[4], str: item.str });
    });

    // Ordina righe dall'alto verso il basso e scrivi testo
    Object.keys(righe)
      .sort((a, b) => b - a)
      .forEach(y => {
        const riga = righe[y]
          .sort((a, b) => a.x - b.x)
          .map(i => i.str)
          .join(" ")
          .trim();
        if (riga) testo += riga + "\n";
      });
  }

  return testo;
}

export default function PdfUploader({ onImporta, onTestoEstratto }) {
  const [stato, setSato] = useState("idle"); // idle | loading | ok | err
  const [info, setInfo] = useState("");
  const fileRef = useRef();

  async function gestisciFile(file) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setSato("err"); setInfo("Seleziona un file PDF valido."); return;
    }

    setSato("loading");
    setInfo("Lettura PDF in corso... (potrebbe richiedere qualche secondo)");

    try {
      const arrayBuffer = await file.arrayBuffer();
      const testo = await estraiTestoDaPDF(arrayBuffer);

      if (!testo || testo.trim().length < 100) {
        setSato("err");
        setInfo("Testo non leggibile. Il PDF potrebbe essere una scansione immagine. Usa il Metodo 2 (incolla testo).");
        return;
      }

      // Passa il testo estratto al componente padre
      onTestoEstratto(testo);
      setSato("ok");
      setInfo("✅ PDF letto correttamente! Premi IMPORTA per caricare i dati.");

    } catch (err) {
      setSato("err");
      setInfo("Errore lettura: " + err.message + ". Prova il Metodo 2.");
    }
  }

  return (
    <div>
      <input
        ref={fileRef}
        type="file"
        accept=".pdf,application/pdf"
        onChange={e => gestisciFile(e.target.files[0])}
        style={{ display: "none" }}
      />
      <button
        onClick={() => fileRef.current.click()}
        style={{
          background: stato === "ok" ? "#0a2a1a" : "#0a1a2a",
          color: stato === "ok" ? C.gr : C.bl,
          border: "1px solid " + (stato === "ok" ? C.gr : C.bl),
          padding: "11px 14px", cursor: "pointer",
          fontFamily: mono, fontSize: 13, fontWeight: 600,
          width: "100%", textAlign: "center",
          WebkitTapHighlightColor: "transparent"
        }}
      >
        {stato === "loading" ? "⏳ Lettura PDF..." :
         stato === "ok" ? "✅ PDF CARICATO — premi IMPORTA" :
         "📄 SELEZIONA PDF DAL TELEFONO"}
      </button>

      {stato !== "idle" && (
        <div style={{
          marginTop: 8, padding: "8px 10px", fontSize: 11, lineHeight: 1.5,
          background: stato === "ok" ? "#0a2a1a" : stato === "err" ? "#2a0808" : "#0a1428",
          border: "1px solid " + (stato === "ok" ? C.gr : stato === "err" ? C.rd : C.bl),
          color: stato === "ok" ? C.gr : stato === "err" ? C.rd : C.bl,
        }}>
          {info}
        </div>
      )}
    </div>
  );
}
