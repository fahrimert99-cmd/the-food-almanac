// Sahne 31 — fazla iyot: tiroid uyarısı, takviye öncesi doktora danış.
import React from "react";
import { BaslikBlok, Etiket, INTER, Ikon, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol, pop } from "../kutuphane";

// zamanlı hap etiketi (x,y = merkez)
const ZHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 24px", fontFamily: INTER, fontWeight: 800,
      fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSor = K(2, "Ask your doctor");
  const cik = tSor - 0.3;
  const tCok = K(1, "Too much iodine");
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [90, 50, 1760])}>
        <Etiket t={t} bas={K(2, "supplements") - 0.1} capa={[1385, 450]} konum={[1660, 300]} metin="SUPPLEMENTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "kelp")} capa={[560, 640]} konum={[190, 440]} metin="KELP" renk={RENK.yesil} />
      </Kamera>
      {/* sol üstte uyarı başlığı */}
      <BaslikBlok t={t} bas={K(0, "More")} bitis={cik} satirlar={["MORE IS NOT", "ALWAYS BETTER"]} x={70} y={190} boyut={76}
        renkler={[RENK.lacivert, RENK.mercan]} />
      <Ikon t={t} bas={tCok} bitis={cik} ad="uyari" x={118} y={390} boyut={84} zemin={RENK.mercan} />
      <Not t={t} bas={K(1, "thyroid")} bitis={cik} metin="Too much iodine can upset the thyroid" x={180} y={350} boyut={32} genislik={450} agirlik={800} />
      <div style={{ opacity: sol(t, cik) }}>
        <ZHap t={t} bas={K(1, "older adults")} metin="OLDER ADULTS" x={1745} y={420} renk={RENK.mercan} />
        <ZHap t={t} bas={K(1, "thyroid disease")} metin="THYROID DISEASE" x={1700} y={510} renk={RENK.mercan} />
      </div>
      <BaslikBlok t={t} bas={tSor} satirlar={["ASK YOUR", "DOCTOR FIRST"]} x={70} y={190} boyut={84} />
    </>
  );
};

export default S31;
