// Sahne 32 — iyot için fazla tuz yemeyin; az tuz kullanan doktora ya da eczacıya sorsun.
import React from "react";
import { BaslikBlok, Etiket, INTER, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, sol, pop } from "../kutuphane";

// zamanlı hap etiketi (x,y = merkez)
const ZHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 24px", fontFamily: INTER, fontWeight: 800,
      fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cik = K(1, "If you use") - 0.25;
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [20, 15, 1870], [90, 55, 1750])}>
        <Etiket t={t} bas={K(1, "your diet")} capa={[520, 640]} konum={[230, 640]} metin="DAIRY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "your diet") + 0.35} capa={[1270, 760]} konum={[1660, 800]} metin="FISH" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "don't eat")} bitis={cik} satirlar={["NO EXTRA", "SALT"]} x={1860} y={260} boyut={100} hiza="sag"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <Ikon t={t} bas={K(0, "extra salt")} bitis={cik} ad="carpi" x={1760} y={520} boyut={110} zemin={RENK.mercan} />
      <Not t={t} bas={K(0, "iodine")} bitis={cik} metin="not as a way to get iodine" x={1860} y={600} hiza="sag" genislik={420} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "less salt")} satirlar={["LESS SALT", "FOR YOUR HEART?"]} x={70} y={190} boyut={72} />
      <div style={{ opacity: sol(t, 1e9) }}>
        <ZHap t={t} bas={K(1, "doctor")} metin="ASK A DOCTOR" x={1600} y={260} renk={RENK.koyuYesil} />
        <ZHap t={t} bas={K(1, "pharmacist")} metin="OR PHARMACIST" x={1600} y={360} renk={RENK.koyuYesil} />
      </div>
    </>
  );
};

export default S32;
