// Sahne 52 — ÜÇ: denge; düşmeyi önlemek kemiği korur.
import React from "react";
import { Baslik, Hap, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sn, an] = pop(t, 0.05, 0.5);
  const tAsk = K(3, "osteoporosis"), pk = eout(ilerle(t, K(3, "If"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])} />
      <div style={{ position: "absolute", left: 1560, top: 110, transform: `translateX(-50%) scale(${sn})`, opacity: an }}>
        <Hap metin="STEP THREE" renk={RENK.altin} />
      </div>
      <Baslik t={t} bas={K(1, "balance")} metin="BALANCE" x={1560} y={260} boyut={132} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "preventing")} metin="fewer falls, fewer fractures" x={1560} y={345} boyut={36} hiza="orta" genislik={600} agirlik={800} />
      {[["TAI CHI", "Tai chi", 1420, RENK.yesil], ["YOGA", "yoga", 1700, RENK.altin]].map(([m, ifade, x, r]) => {
        const [sc, al] = pop(t, K(2, ifade as string), 0.5);
        return (
          <div key={m} style={{ position: "absolute", left: x as number, top: 470, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
            <Hap metin={m as string} renk={r as string} boyut={38} />
          </div>
        );
      })}
      {pk > 0 && (
        <div style={{ position: "absolute", left: 1270, top: 660, width: 560, height: 190, opacity: pk, transform: `translateY(${(1 - pk) * 20}px)`,
          background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }} />
      )}
      <Not t={t} bas={tAsk} metin="Already have osteoporosis?" x={1550} y={690} boyut={34} hiza="orta" genislik={540} agirlik={800} />
      <Baslik t={t} bas={K(3, "ask what")} metin="ASK WHAT IS SAFE" x={1550} y={785} boyut={62} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S52;
