// Sahne 15 — bir yıl sonra: yalnız whey kas ya da kuvvet kazandırmadı.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tYil = K(0, "After a year"), tNo = K(0, "not improved");
  const cik = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 15, 1860])}>
        {/* takvimdeki uydurma rakamlar örtülür, yerine 12 ay çizilir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="164,168 747,144 782,466 196,502" fill="#F6EDDD" />
          <g transform="rotate(-3 470 325)">
            <text x={470} y={268} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 84, fill: RENK.lacivert }}>1 YEAR</text>
            {Array.from({ length: 12 }, (_, i) => (
              <rect key={i} x={248 + (i % 6) * 76} y={308 + Math.floor(i / 6) * 70} width={62} height={56} rx={8}
                fill={t > tYil + i * 0.12 ? RENK.altin : "none"} stroke={RENK.murekkep} strokeWidth={3} />
            ))}
          </g>
        </svg>
        <div style={{ position: "absolute", left: 975, top: 890, width: 58, height: 60,
          background: "radial-gradient(ellipse closest-side, #A9A99F 65%, rgba(169,169,159,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "whey on its own")} capa={[640, 800]} konum={[250, 640]} metin="WHEY ALONE" renk={RENK.mercan} />
      </Kamera>
      {/* görselin sağ kenar izi yumuşatılır */}
      <Panel a={1} genislik={950} opak={0.97} />
      <BaslikBlok t={t} bas={tNo} satirlar={s.meta.baslik!.satirlar} x={1160} y={180} boyut={120} />
      <Liste t={t} x={1160} y={420} aralik={92} boyut={40} isaret="carpi" genislik={700} ogeler={[
        { bas: K(0, "muscle size"), metin: "MUSCLE SIZE", renk: RENK.mercan },
        { bas: K(0, "strength"), metin: "STRENGTH", renk: RENK.mercan },
      ]} />
      <Not t={t} bas={K(0, "compared with")} metin="compared with the carbohydrate drink" x={1164} y={600} boyut={30} genislik={700} />
      <div style={{ position: "absolute", left: 1160, top: 690, width: 700, height: 4, background: RENK.altin, opacity: eout(ilerle(t, cik, 0.4)) }} />
      <Not t={t} bas={K(1, "large dose")} metin="LARGE DOSE" x={1160} y={720} boyut={56} renk={RENK.koyuYesil} agirlik={800} />
      <Not t={t} bas={K(1, "every day")} metin="every day," x={1164} y={808} boyut={38} />
      <Not t={t} bas={K(1, "long time")} metin="for a long time" x={1376} y={808} boyut={38} />

    </>
  );
};

export default S15;
