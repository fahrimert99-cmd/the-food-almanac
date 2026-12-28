// Sahne 29 — Campbell 1992: demir sülfat, TSH 1,6 → 5,4.
import React from "react";
import { BaslikBlok, CubukGrafik, Etiket, IkonYol, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, eout, ilerle } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sc, al] = pop(t, K(2, "no comparison group"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 50, 1820])}>
        <Etiket t={t} bas={K(1, "iron sulfate")} capa={[500, 800]} konum={[200, 500]} metin="IRON TABLETS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "thyroid pill")} capa={[808, 782]} konum={[900, 560]} metin="THYROID PILL" renk={RENK.koyuYesil} />
      </Kamera>
      {s.meta.etiket && (
        <div style={{ position: "absolute", left: 1480, top: 100, transform: "translateX(-50%)", opacity: eout(ilerle(t, 0.1, 0.5)),
          whiteSpace: "nowrap", background: RENK.lacivert, borderRadius: 999, padding: "8px 24px", color: "#fff",
          fontFamily: INTER, fontWeight: 800, fontSize: 24 }}>{s.meta.etiket}</div>
      )}
      <BaslikBlok t={t} bas={K(0, "Iron")} satirlar={b.satirlar} x={1480} y={240} boyut={130} hiza="orta" />
      <Not t={t} bas={K(1, "14 patients")} metin="14 patients · 12 weeks" x={1480} y={320} boyut={34} hiza="orta" genislik={600} />
      <Not t={t} bas={K(1, "average TSH")} metin={b.not!} x={1480} y={385} boyut={28} renk={RENK.gri} hiza="orta" genislik={600} />
      <CubukGrafik t={t} bas={K(1, "1.6")} x={1200} y={540} w={560} h={250} maks={5.6} cubuklar={[
        { etiket: "BEFORE", deger: 1.6, metin: "1.6", renk: RENK.gri, bas: K(1, "1.6") - 0.2 },
        { etiket: "WITH IRON", deger: 5.4, metin: "5.4", renk: RENK.mercan, bas: K(1, "5.4") - 0.3 },
      ]} />
      <div style={{ position: "absolute", left: 1480, top: 868, transform: `translateX(-50%) scale(${sc})`, opacity: al, display: "flex",
        alignItems: "center", gap: 14, whiteSpace: "nowrap", background: "#FCF8EC", border: `3px solid ${RENK.mercan}`, borderRadius: 999,
        padding: "12px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.murekkep }}>
        <IkonYol ad="carpi" boyut={34} renk={RENK.mercan} />
        NO COMPARISON GROUP
      </div>
    </>
  );
};

export default S29;
