// Sahne 40 — sisli kivi bahçesi: fark yok, kanıt kesinliği düşük.
import React from "react";
import { BaslikBlok, Hap, IkonYol, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bitis = K(1, "certainty") - 0.45;
  const hap = (bas: number, metin: string, y: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1470, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al * sol(t, bitis) }}>
        <Hap metin={metin} renk={RENK.altin} boyut={34} />
      </div>
    );
  };
  const [sf, af] = pop(t, K(0, "no clear"), 0.55);
  const kutu = (bas: number, metin: string) => {
    const a = eout(ilerle(t, bas, 0.45));
    return (
      <div style={{ opacity: a, transform: `translateY(${(1 - a) * 16}px)`, background: RENK.altin, color: "#fff", borderRadius: 18,
        padding: "14px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 38, letterSpacing: 2, whiteSpace: "nowrap" }}>{metin}</div>
    );
  };
  return (
    <>
      {/* alttaki sahte imza pencere dışında */}
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1845], [30, 20, 1760])} />
      {hap(K(0, "straining"), "STRAINING", 240)}
      {hap(K(0, "stool softness"), "STOOL SOFTNESS", 340)}
      <div style={{ position: "absolute", left: 1470, top: 500, width: 660, transform: `translate(-50%, 0) scale(${sf})`,
        opacity: af * sol(t, bitis), textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <IkonYol ad="soru" boyut={90} renk={RENK.lacivert} />
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 40, color: RENK.lacivert }}>NO CLEAR DIFFERENCE</div>
        <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 30, color: RENK.lacivert }}>kiwi vs psyllium</div>
      </div>
      <BaslikBlok t={t} bas={K(1, "certainty")} satirlar={s.meta.baslik!.satirlar} x={1470} y={320} boyut={136} hiza="orta" />
      <Not t={t} bas={K(1, "kiwi evidence")} metin="of the kiwi evidence" x={1470} y={570} hiza="orta" genislik={700} boyut={36} />
      <div style={{ position: "absolute", left: 1470, top: 660, transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: 20 }}>
        {kutu(K(1, "as low"), "LOW")}
        <span style={{ opacity: eout(ilerle(t, K(1, "or very"), 0.3)), fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>or</span>
        {kutu(K(1, "very low"), "VERY LOW")}
      </div>
    </>
  );
};

export default S40;
