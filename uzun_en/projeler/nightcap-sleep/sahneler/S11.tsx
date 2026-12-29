// Sahne 11 — gecenin ilk bölümü daha sakin: daha çok derin uyku (yüksek dozlarda). Zaman şeridi şematiktir.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIlk = K(0, "first part"), tDerin = K(0, "more deep sleep"), tDoz = K(0, "higher doses"), tHatir = K(1, "remember");
  const a = eout(ilerle(t, tIlk - 0.1, 0.5)), d = eout(ilerle(t, tDerin, 0.9));
  const [sc, al] = pop(t, tHatir - 0.1, 0.5);
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Etiket t={t} bas={K(0, "settled") - 0.1} capa={[640, 800]} konum={[900, 640]} metin="MORE SETTLED" renk={RENK.yesil} boyut={28} />
      </Kamera>
      <BaslikBlok t={t} bas={tIlk - 0.2} satirlar={s.meta.baslik!.satirlar} x={1540} y={180} boyut={104} hiza="orta" />
      <div style={{ position: "absolute", left: 1230, top: 450, width: 620, height: 74, display: "flex", gap: 6, opacity: a }}>
        <div style={{ flex: 1, borderRadius: "37px 0 0 37px", background: RENK.koyuYesil, color: "#fff", display: "flex", alignItems: "center",
          justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 24 }}>FIRST HALF</div>
        <div style={{ flex: 1, borderRadius: "0 37px 37px 0", background: "#D9D3C4", color: RENK.lacivert, display: "flex", alignItems: "center",
          justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 24 }}>SECOND HALF</div>
      </div>
      <div style={{ position: "absolute", left: 1230, top: 540, width: 307 * d, height: 8, background: RENK.altin, borderRadius: 4 }} />
      <Not t={t} bas={tDerin - 0.1} metin="More deep sleep" x={1540} y={575} hiza="orta" boyut={42} agirlik={800} genislik={620} />
      <Not t={t} bas={tDoz - 0.1} metin="especially at higher doses" x={1540} y={640} hiza="orta" boyut={32} genislik={620} />
      <div style={{ position: "absolute", left: 1540, top: 800, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, borderRadius: 999, padding: "12px 30px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>THE PART PEOPLE REMEMBER</div>
      <div style={{ position: "absolute", left: 1230, top: 410, opacity: a, fontFamily: INTER, fontWeight: 700, fontSize: 20, letterSpacing: 2,
        color: RENK.gri }}>ILLUSTRATIVE</div>
    </>
  );
};

export default S11;
