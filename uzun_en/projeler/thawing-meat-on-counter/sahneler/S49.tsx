// Sahne 49 — donmuştan pişirme yaklaşık %50 daha uzun: 20 dk → yaklaşık 30 dk.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!, c = s.cumleler;
  const t20 = K(1, "20 minutes"), t30 = K(1, "around 30");
  const cubuk = (ad: string, deger: string, w: number, renk: string, bas: number, y: number) => {
    const p = eout(ilerle(t, bas, 0.7));
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1330, top: y, width: 540, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: RENK.lacivert, marginBottom: 8 }}>{ad}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: w * p, height: 52, borderRadius: 12, background: renk }} />
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, color: renk, whiteSpace: "nowrap" }}>{deger}</div>
        </div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1830])}>
        <Etiket t={t} bas={K(0, "longer")} bitis={c[1].bas - 0.15} capa={[1145, 750]} konum={[1150, 470]} metin="ALLOW EXTRA" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1590} y={190} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "50 percent")} vurgu={b.vurgu!} not="longer than usual" x={1590} y={360} genislik={420} />
      <div style={{ opacity: sol(t, 1e9) }}>
        {cubuk("USUAL DINNER", "20 MIN", 250, RENK.gri, t20, 630)}
        {cubuk("FROM FROZEN", "≈ 30 MIN", 375, RENK.altin, t30, 760)}
      </div>
    </>
  );
};

export default S49;
