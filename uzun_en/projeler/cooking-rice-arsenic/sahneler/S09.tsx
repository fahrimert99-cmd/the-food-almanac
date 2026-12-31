// Sahne 9 — araştırma: 173 eşleşmiş toprak ve bitki örneği; üç tahıl.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sayac } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSayi = K(1, "173");
  const [sc, al] = pop(t, tSayi, 0.55);
  const [, at] = pop(t, K(1, "soil"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(1, "rice")} capa={[500, 790]} konum={[500, 915]} metin="RICE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "wheat")} capa={[965, 790]} konum={[965, 915]} metin="WHEAT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "barley")} capa={[1460, 790]} konum={[1460, 915]} metin="BARLEY" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "Researchers")} />}
      <Baslik t={t} bas={K(0, "difference")} bitis={tSayi - 0.35} metin="HOW BIG A DIFFERENCE?" x={960} y={125} boyut={84}
        renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 1090, top: 112, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
        display: "flex", alignItems: "center", gap: 24, whiteSpace: "nowrap", background: "#FCF8EC", border: `4px solid ${RENK.altin}`,
        borderRadius: 26, padding: "0 34px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <span style={{ fontFamily: ANTON, fontSize: 104, color: RENK.altin, lineHeight: 1.15 }}>{sayac(t, tSayi, 173, 0.9)}</span>
        <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert, letterSpacing: 2, lineHeight: 1.25 }}>MATCHED SAMPLES<br />
          <span style={{ fontSize: 26, color: RENK.koyuYesil, letterSpacing: 4, opacity: at }}>SOIL + PLANTS</span></span>
      </div>
    </>
  );
};

export default S09;
