// Sahne 34 — sürpriz: kola diğer gazlı içeceklerden belirgin farklı değil.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Sonuc: React.FC<{ t: number; bas: number; y: number; ust: string; alt: string }> = ({ t, bas, y, ust, alt }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 1200, top: y, width: 640, opacity: al, transform: `scale(${sc})`, background: RENK.kagitAcik,
      border: `3px solid ${RENK.lacivert}`, borderRadius: 24, padding: "18px 26px", fontFamily: INTER, textAlign: "center" }}>
      <div style={{ fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontWeight: 800, fontSize: 28, color: RENK.altin, marginTop: 6, opacity: eout(ilerle(t, bas, 0.5)) }}>{alt}</div>
    </div>
  );
};

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1800])}>
        <Etiket t={t} bas={K(1, "Colas")} capa={[355, 330]} konum={[355, 100]} metin="COLA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "other sodas")} capa={[690, 380]} konum={[830, 100]} metin="OTHER SODAS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "twist") - 0.2} satirlar={s.meta.baslik!.satirlar} x={1520} y={230} boyut={104} hiza="orta" />
      <Sonuc t={t} bas={K(1, "other sodas")} y={480} ust="COLA vs OTHER SODAS" alt="NO SIGNIFICANT DIFFERENCE" />
      <Sonuc t={t} bas={K(1, "drinks were not")} y={660} ust="CAFFEINE vs CAFFEINE FREE" alt="NO SIGNIFICANT DIFFERENCE" />
    </>
  );
};

export default S34;
