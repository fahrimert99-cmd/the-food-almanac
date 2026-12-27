// Sahne 55 — kimler değiştirmeden önce sormalı.
import React from "react";
import { Baslik, INTER, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(0, "ask your doctor"), 0.5));
  return (
    <>
      {/* pencere sola kaydırır; üstteki sahte etiket yazısı kadraj dışında */}
      <Kamera gorsel="tam/55" sinirla={false} pencere={kameraYolu(t, s.sure, [430, 134, 1800], [450, 144, 1750])} />
      <Panel a={1} taraf="sag" genislik={900} opak={0.97} />
      <Baslik t={t} bas={0.1} metin="ASK FIRST IF" x={1190} y={180} boyut={78} renk={RENK.koyuYesil} />
      <Liste t={t} isaret="nokta" x={1190} y={260} aralik={90} boyut={36} genislik={690} ogeler={[
        { bas: K(0, "kidney disease"), metin: "KIDNEY DISEASE", renk: RENK.mercan },
        { bas: K(0, "diabetes"), metin: "DIABETES", renk: RENK.mercan },
        { bas: K(0, "heart failure"), metin: "HEART FAILURE", renk: RENK.mercan },
        { bas: K(0, "medicines"), metin: "POTASSIUM-RAISING MEDICINES", renk: RENK.mercan },
        { bas: K(1, "told to limit"), metin: "TOLD TO LIMIT POTASSIUM", renk: RENK.mercan },
      ]} />
      <div style={{ position: "absolute", left: 1190, top: 750, width: 650, opacity: a, transform: `translateY(${(1 - a) * 16}px)`,
        background: RENK.lacivert, borderRadius: 26, padding: "20px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 34,
        lineHeight: 1.3, color: "#fff" }}>
        Ask your doctor or pharmacist before you switch
      </div>
    </>
  );
};

export default S55;
