// Sahne 45 — güvenlik: 180/120 üstü tekrar ölç, doktor; belirtiler varsa 911
import React from "react";
import { ANTON, BaslikBlok, INTER, Kamera, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tAcil = K(2, "With chest pain");
  const tGit = tAcil - 0.3;
  const aDr = eout(ilerle(t, K(1, "contact your doctor"), 0.5)) * sol(t, tGit);
  const [sc, al] = pop(t, K(2, "call 911"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1760])} />
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={950} />
      <BaslikBlok t={t} bas={0.25} satirlar={[b.satirlar.join(" ")]} x={1450} y={170} boyut={100} hiza="orta" renkler={[RENK.lacivert]} />
      <VurguRozet t={t} bas={K(0, "above 180")} bitis={tGit} vurgu="180/120" not="above this: wait a minute, test again"
        x={1450} y={270} genislik={600} boyut={130} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1150, top: 600, width: 600, opacity: aDr, transform: `translateY(${(1 - aDr) * 16}px)`,
        background: RENK.lacivert, borderRadius: 26, padding: "22px 0", textAlign: "center", color: "#fff", fontFamily: INTER }}>
        <div style={{ fontWeight: 500, fontSize: 28 }}>If it stays that high</div>
        <div style={{ fontWeight: 800, fontSize: 36 }}>Contact your doctor right away</div>
      </div>
      <Liste t={t} x={1220} y={280} aralik={92} boyut={40} genislik={600} isaret="nokta" ogeler={[
        { bas: K(2, "chest pain"), metin: "Chest pain", renk: RENK.mercan },
        { bas: K(2, "trouble breathing"), metin: "Trouble breathing", renk: RENK.mercan },
        { bas: K(2, "weakness"), metin: "Weakness", renk: RENK.mercan },
        { bas: K(2, "trouble speaking"), metin: "Trouble speaking", renk: RENK.mercan },
      ]} />
      <div style={{ position: "absolute", left: 1450, top: 690, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        background: RENK.mercan, color: "#fff", borderRadius: 30, padding: "4px 70px 14px", whiteSpace: "nowrap",
        fontFamily: ANTON, fontSize: 130, lineHeight: 1.2, boxShadow: "0 12px 30px rgba(48,40,34,0.25)" }}>CALL 911</div>
    </>
  );
};

export default S45;
