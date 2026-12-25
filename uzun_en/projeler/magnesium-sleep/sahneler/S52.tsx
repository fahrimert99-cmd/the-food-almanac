// Sahne 52 — tek seferde tek değişiklik, birkaç hafta uyku günlüğü.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Takvimlerdeki sahte rakamları kâğıt tonuyla kapatır: x, y, genişlik, yükseklik, renk
const YAMALAR: [number, number, number, number, string][] = [
  [472, 164, 15, 18, "#ebe6d3"], [481, 252, 19, 16, "#ebe4d4"], [491, 338, 16, 17, "#e2ddca"], [495, 405, 15, 12, "#dfd6c7"],
  [675, 115, 30, 14, "#b9ae9a"], [736, 209, 58, 14, "#bdb59e"], [818, 210, 17, 11, "#b7af9c"], [858, 206, 19, 15, "#704f2c"],
  [925, 200, 34, 12, "#b5a98f"], [968, 200, 60, 11, "#99997f"], [1010, 184, 20, 14, "#44443c"], [737, 224, 14, 16, "#cbbda2"],
  [738, 312, 19, 14, "#d3c5aa"], [738, 386, 13, 12, "#d5cdb8"], [880, 309, 17, 14, "#956638"], [878, 376, 16, 15, "#aa7a52"],
  [988, 442, 34, 10, "#eed5ac"], [479, 140, 16, 10, "#ddd1b9"], [485, 312, 10, 10, "#e8e1d1"], [495, 410, 12, 7, "#dcd3c4"],
];
// Üst sıradaki bozuk halka / yazı şeridi (hafif eğik)
const SERIT = "M 456 108 L 710 90 L 712 110 L 458 130 Z";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const t2 = K(1, "If nothing");
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1850])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={SERIT} fill="#8d8575" />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={472 + i * 20} y1={121 - i * 1.4} x2={470 + i * 20} y2={108 - i * 1.4} stroke="#2f2b26" strokeWidth={4} strokeLinecap="round" />
          ))}
        </svg>
        {YAMALAR.map(([x, y, w, h, renk], i) => (
          <div key={i} style={{ position: "absolute", left: x - 2, top: y - 2, width: w + 4, height: h + 4, borderRadius: 6,
            background: renk, boxShadow: `0 0 4px 2px ${renk}` }} />
        ))}
        <Etiket t={t} bas={K(0, "sleep")} bitis={t2} capa={[380, 760]} konum={[760, 920]} metin="SLEEP NOTES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "keep buying")} capa={[870, 420]} konum={[1180, 620]} metin="KEEP BUYING?" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "If")} satirlar={b.satirlar} x={1670} y={180} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "one thing")} bitis={t2} vurgu="1 CHANGE" not="at a time" x={1670} y={380} genislik={400} boyut={76} />
      <Not t={t} bas={K(0, "few weeks")} bitis={t2} metin="FOR A FEW WEEKS" x={1670} y={600} boyut={36} hiza="orta" genislik={440} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "nothing changes")} vurgu="NO CHANGE?" x={1670} y={400} genislik={420} boyut={68} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "little reason")} metin="little reason to keep buying it" x={1670} y={580} boyut={34} hiza="orta" genislik={400} />
    </>
  );
};

export default S52;
