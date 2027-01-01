// Sahne 13 — bir yıllık deneme: 208 kişi, beş grup.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tBes = K(1, "by chance"), tGr = K(1, "five groups");
  const [st, at] = pop(t, tBes, 0.5);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1850])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "full year") - 0.1} metin={b.satirlar[0]} x={1520} y={270} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "208")} vurgu={b.vurgu!} not={b.not} x={1520} y={380} genislik={460} boyut={150} />
      <div style={{ position: "absolute", left: 1520, top: 706, transform: `translate(-50%,0) scale(${st})`, opacity: at, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.koyuYesil }}>SORTED BY CHANCE</div>
      {[0, 1, 2, 3, 4].map((i) => {
        const [sc, al] = pop(t, tGr - 0.1 + i * 0.12, 0.45);
        return (
          <div key={i} style={{ position: "absolute", left: 1330 + i * 95 - 40, top: 780, width: 80, height: 80, borderRadius: "50%",
            background: RENK.koyuYesil, border: `4px solid ${RENK.kagitAcik}`, color: "#fff", display: "flex", alignItems: "center",
            justifyContent: "center", fontFamily: ANTON, fontSize: 44, transform: `scale(${sc})`, opacity: al,
            boxShadow: "0 8px 22px rgba(48,40,34,0.22)" }}>{i + 1}</div>
        );
      })}
      <Baslik t={t} bas={tGr} metin="FIVE GROUPS" x={1520} y={910} boyut={48} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S13;
