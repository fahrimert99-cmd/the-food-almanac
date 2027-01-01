// Sahne 23 — İtalyan çalışması: buzdolabında gece çözdürme, Salmonella sayısı aynı ya da biraz düşük.
import React from "react";
import { ANTON, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const aS = eout(ilerle(t, K(0, "seeded"), 0.5));
  const tGece = K(0, "overnight");
  const [sc, al] = pop(t, tGece, 0.55);
  const aSon = eout(ilerle(t, K(0, "the same"), 0.5));
  const aDus = eout(ilerle(t, K(0, "somewhat lower"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "burgers")} capa={[570, 330]} konum={[330, 180]} metin="POULTRY BURGERS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "sausages")} capa={[990, 330]} konum={[940, 180]} metin="SAUSAGES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "kebabs")} capa={[1450, 490]} konum={[1550, 180]} metin="KEBABS" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 890, transform: "translate(-50%, -50%)", opacity: aS * (1 - al) }}>
        <Hap metin="SEEDED WITH SALMONELLA" renk={RENK.mercan} boyut={30} />
      </div>
      {al > 0 && (
        <div style={{ position: "absolute", left: 960, top: 892, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
          display: "flex", alignItems: "center", gap: 26, whiteSpace: "nowrap", background: "#FCF8EC", border: `4px solid ${RENK.koyuYesil}`,
          borderRadius: 30, padding: "20px 40px", boxShadow: "0 12px 30px rgba(48,40,34,0.24)" }}>
          <Hap metin="OVERNIGHT · IN THE FRIDGE" renk={RENK.lacivert} boyut={28} />
          <div style={{ width: 760, position: "relative", display: "flex", gap: 18, justifyContent: "center", fontSize: 58, lineHeight: 1.15, fontFamily: ANTON }}>
            <span style={{ position: "absolute", inset: 0, textAlign: "center", color: RENK.gri, opacity: 1 - aSon }}>SALMONELLA NUMBERS</span>
            <span style={{ color: RENK.lacivert, opacity: aSon }}>SAME</span>
            <span style={{ color: RENK.koyuYesil, opacity: aDus }}>OR SOMEWHAT LOWER</span>
          </div>
        </div>
      )}
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "Italian")} />}
    </>
  );
};

export default S23;
