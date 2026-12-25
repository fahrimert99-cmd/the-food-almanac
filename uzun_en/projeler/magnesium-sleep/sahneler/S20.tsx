// Sahne 20 — doz: 500 mg ile 350 mg takviye sınırı karşılaştırması; sonra öz bildirim günlükleri.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const X = 1150, W = 700;

const Cubuk: React.FC<{ t: number; bas: number; y: number; ad: string; deger: number; renk: string }> = ({ t, bas, y, ad, deger, renk }) => {
  const p = eout(ilerle(t, bas, 0.8));
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: X, top: y, opacity: al }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: RENK.lacivert, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>{ad}</div>
      <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ height: 70, width: (W - 190) * (deger / 500) * p, background: renk, borderRadius: 12 }} />
        <div style={{ fontFamily: ANTON, fontSize: 60, color: renk, whiteSpace: "nowrap" }}>{deger} MG</div>
      </div>
    </div>
  );
};

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(1, "own logs")} capa={[900, 880]} konum={[1240, 880]} renk={RENK.altin} metin="SELF-REPORTED LOGS" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "dose")} satirlar={s.meta.baslik!.satirlar} x={X} y={200} boyut={110} />
      <Cubuk t={t} bas={K(0, "500")} y={310} ad="STUDY DOSE, PER DAY" deger={500} renk={RENK.mercan} />
      <Cubuk t={t} bas={K(0, "safety limit")} y={480} ad="SUPPLEMENT LIMIT" deger={350} renk={RENK.yesil} />
      <Not t={t} bas={K(1, "relied")} metin="Sleep results also relied on self-reports" x={X} y={660} boyut={32} genislik={700} />
    </>
  );
};

export default S20;
