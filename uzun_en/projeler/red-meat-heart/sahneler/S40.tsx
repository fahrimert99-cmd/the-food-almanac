// Sahne 40 — 85% yağsız kıyma: 5 g, etiket günlük değerinin dörtte biri.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tDV = K(1, "Daily Value"), t20 = K(1, "20"), tC = K(1, "a quarter");
  const aBar = eout(ilerle(t, tDV, 0.5));
  const pC = eout(ilerle(t, tC, 0.6));
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1810])}>
        {/* kart destesindeki sahte harf örtülür */}
        <div style={{ position: "absolute", left: 682, top: 310, width: 86, height: 66,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #47597b 0%, #47597b 68%, rgba(71,89,123,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "85")} capa={[470, 620]} konum={[400, 950 - 40]} metin="85% LEAN GROUND BEEF" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Three ounces")} metin={b.satirlar[0]} x={1470} y={190} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "cooked")} metin="cooked" x={1470} y={252} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "5 grams")} vurgu={b.vurgu!} x={1470} y={320} genislik={480} boyut={140} />
      <Not t={t} bas={K(0, "5 grams") + 0.2} metin={b.not!} x={1470} y={525} boyut={30} hiza="orta" />
      {aBar > 0 && (
        <div style={{ position: "absolute", left: 1190, top: 640, width: 560, opacity: aBar, fontFamily: INTER, color: RENK.lacivert }}>
          <div style={{ fontWeight: 800, fontSize: 30, letterSpacing: 2, textAlign: "center", marginBottom: 14 }}>LABEL DAILY VALUE</div>
          <div style={{ display: "flex", gap: 8, height: 84 }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} style={{ flex: 1, borderRadius: 12, border: `4px solid ${RENK.lacivert}`, background: RENK.kagitAcik, overflow: "hidden" }}>
                {i === 0 && <div style={{ width: `${pC * 100}%`, height: "100%", background: RENK.altin }} />}
              </div>
            ))}
          </div>
          <div style={{ fontWeight: 800, fontSize: 36, textAlign: "right", marginTop: 10, opacity: eout(ilerle(t, t20, 0.4)) }}>20 g</div>
        </div>
      )}
      {(() => {
        const [sc, al] = pop(t, tC, 0.5);
        return <div style={{ position: "absolute", left: 1190, top: 810, transform: `scale(${sc})`, opacity: al, fontFamily: INTER, fontWeight: 800,
          fontSize: 40, color: "#fff", background: RENK.koyuYesil, borderRadius: 999, padding: "10px 30px" }}>= A QUARTER</div>;
      })()}
    </>
  );
};

export default S40;
