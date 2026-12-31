// Sahne 49 — kan sulandırıcı; omega-3 takviyesi uyarısı chia'ya özgü değil.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "not specifically"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [80, 50, 1760], [30, 20, 1860])}>
        <Etiket t={t} bas={K(0, "chia")} capa={[1340, 400]} konum={[1700, 250]} metin="CHIA" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "omega-3")} capa={[470, 520]} konum={[250, 760]} metin="SUPPLEMENTS" renk={RENK.altin} />
      </Kamera>
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "blood thinner")} metin="ON A BLOOD THINNER?" x={960} y={92} boyut={76} hiza="orta" />
      <Not t={t} bas={K(0, "warfarin")} metin="such as warfarin: mention chia too" x={960} y={138} boyut={34} hiza="orta" genislik={900} />
      <Not t={t} bas={K(1, "High-dose")} metin="High-dose omega-3 supplements may raise bleeding risk" x={960} y={838} boyut={34} hiza="orta" agirlik={800} genislik={1300} />
      <div style={{ position: "absolute", left: 960, top: 894, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "6px 26px",
        fontFamily: "Inter", fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>That warning is not specifically about chia seeds</div>
    </>
  );
};

export default S49;
