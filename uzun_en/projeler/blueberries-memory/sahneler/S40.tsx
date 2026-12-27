// Sahne 40 — şeker kullanımı fikri: insülin direnci olan 50–65 yaş denemesi.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; x: number; y: number; w: number; ana: string; alt: string; renk: string }> = ({ t, bas, x, y, w, ana, alt, renk }) => {
  const [sc, al] = pop(t, bas, 0.55);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "10px 6px 16px", textAlign: "center" }}>
      <div style={{ fontFamily: ANTON, fontSize: 58, lineHeight: 1.25, color: renk, whiteSpace: "nowrap" }}>{ana}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.lacivert }}>{alt}</div>
    </div>
  );
};

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 35, 1800])}>
        <Etiket t={t} bas={K(0, "handles sugar")} capa={[730, 470]} konum={[1180, 300]} metin="SUGAR HANDLING" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "Another idea")} metin="ANOTHER IDEA" x={960} y={70} hiza="orta" genislik={500} boyut={42} agirlik={800} />
      <Kart t={t} bas={K(1, "aged 50")} x={235} y={280} w={370} ana="AGES 50–65" alt="adults in the trial" renk={RENK.lacivert} />
      <Kart t={t} bas={K(1, "insulin resistance")} x={235} y={460} w={370} ana="INSULIN" alt="resistance" renk={RENK.altin} />
      <Kart t={t} bas={K(1, "lower insulin")} x={1700} y={280} w={350} ana="LOWER" alt="insulin levels" renk={RENK.yesil} />
      <Kart t={t} bas={K(1, "better scores")} x={1700} y={460} w={350} ana="BETTER" alt="on some thinking tests" renk={RENK.koyuYesil} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S40;
