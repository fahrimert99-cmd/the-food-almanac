// Sahne 55 — özet: ekmek diliminde "yakında kalan" küçük halka ve "uzağa yayılan" geniş halka (temsili).
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYakin = K(1, "most compounds"), tUzak = K(1, "one toxin"), tGor = K(1, "you can't see");
  const pY = eout(ilerle(t, tYakin, 0.8)), pU = eout(ilerle(t, tUzak, 1.6));
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [0, 0, 1920])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {pY > 0 && <circle cx={990} cy={520} r={70 + 100 * pY} fill="none" stroke={RENK.yesil} strokeWidth={9} strokeDasharray="20 12" opacity={pY} />}
          {pU > 0 && <ellipse cx={965} cy={530} rx={170 + 230 * pU} ry={170 + 130 * pU} fill={RENK.mercan} fillOpacity={0.1}
            stroke={RENK.mercan} strokeWidth={9} strokeDasharray="20 12" opacity={Math.min(1, pU * 2)} />}
        </svg>
        <Etiket t={t} bas={K(0, "fuzz")} bitis={tYakin - 0.2} capa={[990, 470]} konum={[1570, 330]} metin="THE FUZZ ON TOP" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "more than")} bitis={tYakin - 0.2} metin="MORE THAN" x={90} y={440} boyut={92} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "the fuzz")} bitis={tYakin - 0.2} metin="THE FUZZ" x={90} y={550} boyut={92} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "bread test")} metin="IN THE BREAD TEST" x={90} y={200} boyut={32} agirlik={800} renk={RENK.altin} />
      <Baslik t={t} bas={tYakin} metin="MOST COMPOUNDS" x={90} y={400} boyut={54} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "stayed close")} metin="STAYED CLOSE" x={90} y={480} boyut={68} renk={RENK.yesil} />
      <Baslik t={t} bas={tUzak} metin="ONE TOXIN" x={1480} y={400} boyut={64} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "spread far")} metin="SPREAD FAR" x={1480} y={490} boyut={80} renk={RENK.mercan} />
      <Ikon t={t} bas={tGor} ad="soru" x={1660} y={660} boyut={110} zemin={RENK.lacivert} />
      <Not t={t} bas={tGor} metin="You can't see which one you have" x={1660} y={740} boyut={32} hiza="orta" genislik={380} agirlik={800} />
      <Not t={t} bas={tYakin} metin="ILLUSTRATIVE" x={90} y={880} boyut={24} agirlik={800} renk={RENK.gri} />
    </>
  );
};

export default S55;
