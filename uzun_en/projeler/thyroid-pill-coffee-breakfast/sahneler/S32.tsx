// Sahne 32 — mide asidi: mide solda, sağda başlık ve ihtiyaç akışı.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Panel, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tAsit = K(1, "acidic stomach");
  const tIlac = K(2, "heartburn medicines");
  const adim = [
    { bas: tAsit, metin: "ACIDIC STOMACH", renk: RENK.altin },
    { bas: K(1, "absorbed"), metin: "PILL ABSORBED WELL", renk: RENK.yesil },
  ];
  const [sc, al] = pop(t, tIlac, 0.55);
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 30, 1780])}>
        <Parcaciklar t={t} bas={tAsit} kaynak={[520, 760]} hedef={[560, 520]} adet={30} aralik={0.14} kavis={-60} tohum="asit" />
        <Etiket t={t} bas={K(1, "pill")} capa={[655, 180]} konum={[880, 150]} metin="THE PILL" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={900} />
      <BaslikBlok t={t} bas={K(0, "Stomach acid")} satirlar={b.satirlar} x={1480} y={230} boyut={104} hiza="orta" />
      {adim.map((o, i) => {
        const [s2, a2] = pop(t, o.bas, 0.5);
        return (
          <React.Fragment key={o.metin}>
            {i > 0 && <div style={{ position: "absolute", left: 1456, top: 450, opacity: a2, fontFamily: INTER, fontWeight: 800, fontSize: 56, color: RENK.altin }}>↓</div>}
            <div style={{ position: "absolute", left: 1480, top: 370 + i * 160, transform: `translate(-50%,0) scale(${s2})`, opacity: a2,
              whiteSpace: "nowrap", background: RENK.kagitAcik, border: `4px solid ${o.renk}`, borderRadius: 999, padding: "14px 36px",
              fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{o.metin}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 1480, top: 730, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 22, padding: "20px 38px", fontFamily: INTER, fontWeight: 800, fontSize: 34 }}>
        HEARTBURN MEDICINES
      </div>
    </>
  );
};

export default S32;
