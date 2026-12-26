// Sahne 26 — düşük depo bağlantısı: çoğunlukla eksikliğin yaygın olduğu gruplarda; diyetle solar.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ciz = eout(ilerle(t, K(0, "lower iron stores"), 0.8));
  const solma = eout(ilerle(t, K(0, "faded"), 1.0));
  const kutu = (bas: number, metin: string, x: number, w: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 250, width: w, height: 80, opacity: al, transform: `scale(${sc})`,
        display: "flex", alignItems: "center", justifyContent: "center", background: "#FCF8EC", border: `4px solid ${renk}`,
        borderRadius: 999, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1800])}>
        <Etiket t={t} bas={K(0, "rest of the diet")} capa={[640, 720]} konum={[290, 850]} metin="REST OF THE DIET" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The link")} metin="THE LINK" x={70} y={150} boyut={100} renk={RENK.koyuYesil} />
      {kutu(K(0, "The link") + 0.25, "TEA", 70, 190, RENK.altin)}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={272} y1={290} x2={272 + 118 * ciz} y2={290} stroke={RENK.mercan} strokeWidth={9} strokeLinecap="round"
          strokeOpacity={1 - 0.65 * solma} strokeDasharray={solma > 0.05 ? "4 22" : undefined} />
      </svg>
      <div style={{ opacity: 1 - 0.4 * solma }}>{kutu(K(0, "lower iron stores"), "LOWER IRON STORES", 402, 400, RENK.mercan)}</div>
      <Not t={t} bas={K(0, "mainly")} metin="Mainly in groups where" x={74} y={390} boyut={36} agirlik={800} />
      <Not t={t} bas={K(0, "iron deficiency")} metin="iron deficiency was already common" x={74} y={440} boyut={36} />
      <Baslik t={t} bas={K(0, "often faded")} metin="OFTEN FADED" x={70} y={570} boyut={76} renk={RENK.mercan} />
      <Not t={t} bas={K(0, "taken into account")} metin="once diet was taken into account" x={74} y={620} boyut={32} />
    </>
  );
};

export default S26;
