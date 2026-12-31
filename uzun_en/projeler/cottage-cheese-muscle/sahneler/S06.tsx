// Sahne 6 — büyüteç altında lor; sağda kazein payı ve yavaş sindirim.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOran = K(0, "close to 80"), tYavas = K(2, "digests slowly"), tGece = K(2, "long night");
  const p = eout(ilerle(t, tOran, 1.2));
  const aO = eout(ilerle(t, tOran - 0.1, 0.4));
  const aG = eout(ilerle(t, tGece, 0.6));
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1830])}>
        {/* cep saatinin bozuk rakamları sade bir kadranla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={954} cy={907} rx={67} ry={39} fill="#F4F0E4" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
            const a = (i * Math.PI) / 6;
            return <line key={i} x1={954 + 53 * Math.sin(a)} y1={907 - 30 * Math.cos(a)} x2={954 + 62 * Math.sin(a)} y2={907 - 36 * Math.cos(a)} stroke={RENK.murekkep} strokeWidth={3} />;
          })}
          <path d="M954 907 L954 880 M954 907 L988 920" stroke={RENK.murekkep} strokeWidth={5} strokeLinecap="round" fill="none" />
          <circle cx={954} cy={907} r={6} fill={RENK.murekkep} />
        </svg>
        <Etiket t={t} bas={K(1, "curd")} capa={[380, 660]} konum={[270, 905]} metin="CASEIN FORMS CURD" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "casein")} satirlar={s.meta.baslik!.satirlar} x={1520} y={200} boyut={120} hiza="orta" />
      <Not t={t} bas={K(0, "casein") + 0.5} metin={s.meta.baslik!.not!} x={1520} y={420} boyut={34} hiza="orta" genislik={700} />
      {/* süt proteininde kazein payı */}
      <div style={{ position: "absolute", left: 1210, top: 500, width: 620, height: 70, borderRadius: 16, overflow: "hidden", background: "#E4DDCB", opacity: aO, border: `3px solid ${RENK.lacivert}` }}>
        <div style={{ width: `${80 * p}%`, height: "100%", background: RENK.koyuYesil }} />
      </div>
      <Not t={t} bas={tOran} metin="≈ 80% of milk protein is casein" x={1520} y={592} boyut={34} agirlik={800} hiza="orta" genislik={700} />
      <BaslikBlok t={t} bas={tYavas} satirlar={["DIGESTS SLOWLY"]} x={1520} y={730} boyut={76} hiza="orta" renkler={[RENK.altin]} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aG }}>
        <path d="M1315 800 a38 38 0 1 0 36 52 a30 30 0 0 1 -36 -52 Z" fill={RENK.altin} />
      </svg>
      <Not t={t} bas={tGece} metin="Long night without food" x={1380} y={820} boyut={38} agirlik={800} />
    </>
  );
};

export default S06;
