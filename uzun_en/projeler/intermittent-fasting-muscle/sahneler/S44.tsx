// Sahne 44 — protein kaynakları: nesne etiketleri, sonra böbrek uyarısı.
import React from "react";
import { Etiket, Hap, Ikon, INTER, ANTON, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik = c[1].bas - 0.2;
  const digerleri = [["fish", "FISH"], ["poultry", "POULTRY"], ["cottage cheese", "COTTAGE CHEESE"], ["lentils", "LENTILS"]];
  const aK = eout(ilerle(t, K(1, "serious kidney"), 0.5));
  const [sd, ad] = pop(t, K(1, "ask your doctor"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(0, "eggs")} capa={[400, 440]} konum={[210, 270]} metin="EGGS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "Greek yogurt")} capa={[960, 360]} konum={[1390, 300]} metin="GREEK YOGURT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "beans")} capa={[610, 720]} konum={[220, 850]} metin="BEANS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "tofu")} capa={[1420, 590]} konum={[1660, 390]} metin="TOFU" renk={RENK.yesil} />
      </Kamera>
      {/* görselde olmayanlar üstte sırayla */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 64, display: "flex", justifyContent: "center", gap: 20, opacity: sol(t, cik) }}>
        {digerleri.map(([ifade, metin]) => {
          const [sc, al] = pop(t, K(0, ifade), 0.45);
          return <div key={metin} style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={metin} renk={RENK.lacivert} /></div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 960, top: 34, transform: `translate(-50%, ${(1 - aK) * -16}px)`, opacity: aK, background: "#FCF8EC",
        border: `4px solid ${RENK.mercan}`, borderRadius: 24, padding: "4px 40px 10px", textAlign: "center", whiteSpace: "nowrap",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 54, color: RENK.mercan }}>SERIOUS KIDNEY DISEASE?</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, transform: `scale(${sd})`, opacity: ad }}>
          You may need less protein: ask your doctor first
        </div>
      </div>
      <Ikon t={t} bas={K(1, "serious kidney")} ad="uyari" x={470} y={98} zemin={RENK.mercan} />
    </>
  );
};

export default S44;
