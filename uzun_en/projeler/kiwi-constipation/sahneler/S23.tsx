// Sahne 23 — ince ayrıntı: büyüteç solda; sağda yalnız IBS grubunun iki değeri.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satirlar = [
    { ad: "PSYLLIUM", v: 1.9, bas: K(1, "1.9"), renk: RENK.altin },
    { ad: "KIWI", v: 1.7, bas: K(1, "1.7"), renk: RENK.koyuYesil },
  ];
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        {/* fazladan ikinci sap: kâğıt rengi yumuşak yama */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs><filter id="s23y" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" /></filter></defs>
          <path d="M100 640 L300 615 L345 690 L392 742 L440 772 L500 792 L570 806 L600 850 L540 930 L480 990 L90 990 Z" fill="rgb(242,240,234)" filter="url(#s23y)" />
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "fine print")} metin="THE FINE PRINT" x={1520} y={220} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(1, "irritable")} metin="IBS group only" x={1520} y={300} boyut={38} hiza="orta" genislik={500} agirlik={800} renk={RENK.koyuYesil} />
      {satirlar.map((o, i) => {
        const a = eout(ilerle(t, o.bas, 0.4)), p = eout(ilerle(t, o.bas, 0.8));
        return (
          <div key={o.ad} style={{ position: "absolute", left: 1230, top: 410 + i * 170, width: 640, opacity: a }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.lacivert }}>{o.ad}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ width: (o.v / 1.9) * 440 * p, height: 58, borderRadius: 10, background: o.renk }} />
              <div style={{ fontFamily: ANTON, fontSize: 80, color: o.renk }}>{o.v}</div>
            </div>
          </div>
        );
      })}
      <Not t={t} bas={K(1, "slightly better")} metin="Psyllium slightly ahead" x={1520} y={770} boyut={34} hiza="orta" genislik={600} />
    </>
  );
};

export default S23;
