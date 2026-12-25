// Sahne 56 — doktora ne zaman: solda masa ve stetoskop, sağda uyarı listesi.
import React from "react";
import { ANTON, Baslik, Kamera, Liste, Panel, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFix = K(1, "Magnesium");
  const [sc, al] = pop(t, K(1, "won't"), 0.5);
  return (
    <>
      {/* görsel sola yaslı; sağ kenar boşluğu panelin altında kalır */}
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [316, 58, 1720], [326, 76, 1660])} sinirla={false} />
      <Panel a={1} taraf="sag" genislik={1040} opak={0.97} />
      <Baslik t={t} bas={K(0, "see a doctor")} metin="SEE A DOCTOR IF" x={1090} y={230} boyut={96} renk={RENK.koyuYesil} />
      <Liste t={t} x={1094} y={336} aralik={100} boyut={38} genislik={790} isaret="nokta" ogeler={[
        { bas: K(0, "poor sleep"), metin: "POOR SLEEP FOR MONTHS", renk: RENK.altin },
        { bas: K(0, "you snore"), metin: "LOUD SNORING OR GASPING", renk: RENK.altin },
        { bas: K(0, "your legs"), metin: "RESTLESS LEGS AT NIGHT", renk: RENK.altin },
        { bas: K(0, "you feel low"), metin: "FEELING LOW", renk: RENK.altin },
      ]} />
      <div style={{ position: "absolute", left: 1094, top: 790, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.lacivert, color: "#fff", borderRadius: 22, padding: "20px 34px", whiteSpace: "nowrap",
        fontFamily: ANTON, fontSize: 46, letterSpacing: 1, visibility: t >= tFix ? "visible" : "hidden" }}>
        MAGNESIUM WON’T FIX THOSE
      </div>
    </>
  );
};

export default S56;
