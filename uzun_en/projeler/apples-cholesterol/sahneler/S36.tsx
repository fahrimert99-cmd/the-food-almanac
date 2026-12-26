// Sahne 36 — "günde bir elma" sözü: çanta solda, sağda başlık, anket ve katılımcı sayısı.
import React from "react";
import { Baslik, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const aK = eout(ilerle(t, K(1, "Researchers"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])} />
      <Baslik t={t} bas={K(0, "old saying") - 0.1} metin={s.meta.baslik?.satirlar[0] ?? ""} x={1400} y={270} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "national US")} metin="NATIONAL US SURVEY" x={1400} y={420} boyut={66} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "health and nutrition")} metin="health and nutrition" x={1400} y={465} boyut={36} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={K(1, "8,399") - 0.05} vurgu="8,399" not="ADULTS" x={1400} y={550} boyut={140} genislik={500} />
      {/* kaynak sağda: sol üstte bölüm rozeti ve çanta var */}
      <div style={{ position: "absolute", left: 1400, top: 850, transform: "translateX(-50%)", opacity: aK, display: "flex", alignItems: "center", gap: 14,
        background: RENK.lacivert, borderRadius: 999, padding: "12px 28px 12px 20px", color: "#fff", fontFamily: INTER, fontWeight: 800,
        fontSize: 26, whiteSpace: "nowrap" }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: RENK.altin }} />{s.meta.etiket}
      </div>
    </>
  );
};

export default S36;
