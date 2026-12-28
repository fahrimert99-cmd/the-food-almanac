// Sahne 14 — çalışmanın sınırları.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBir = K(1, "one meal"), tGenc = K(1, "young people"), tSaat = K(1, "few hours"), tAy = K(2, "months or years"), tYasli = K(3, "older adults"), tYok = K(3, "not studied");
  const pIsaret = eout(ilerle(t, K(0, "limits"), 0.6));
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1860])}>
        {/* takvimdeki sahte rakamlar temiz bir sayfayla örtülür (tabak dışarıda bırakılır) */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <mask id="tabakDisi">
              <rect width={1920} height={1080} fill="#fff" />
              <ellipse cx={727} cy={710} rx={229} ry={199} fill="#000" />
            </mask>
          </defs>
          <g mask="url(#tabakDisi)">
            <polygon points="210,285 658,246 672,420 694,530 560,700 262,728" fill="#f6efdc" />
            {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => (
              <rect key={`${r}-${c}`} x={248 + c * 78 + r * 8} y={340 + r * 84 - c * 9} width={60} height={60} rx={8} fill="none"
                stroke="#6b5a48" strokeWidth={3} opacity={0.55} />
            )))}
            <circle cx={286} cy={368} r={46 * pIsaret} fill="none" stroke={RENK.mercan} strokeWidth={8} />
          </g>
          <ellipse cx={727} cy={710} rx={260} ry={220} fill={kagit(0)} />
        </svg>
        <Etiket t={t} bas={tBir} bitis={tAy - 0.2} capa={[700, 730]} konum={[880, 480]} metin="ONE MEAL" renk={RENK.altin} />
        <Etiket t={t} bas={tAy} capa={[420, 330]} konum={[520, 90]} metin="NOT MONTHS OR YEARS" renk={RENK.mercan} />
      </Kamera>
      {s.meta.baslik && <BaslikBlok t={t} bas={tBir} satirlar={s.meta.baslik.satirlar} x={1420} y={230} boyut={130} hiza="orta" />}
      <Liste t={t} x={1110} y={380} aralik={100} boyut={40} isaret="nokta" genislik={760} ogeler={[
        { bas: tGenc, metin: "Young people", renk: RENK.altin }, { bas: tSaat, metin: "A few hours", renk: RENK.altin }]} />
      <Liste t={t} x={1110} y={600} boyut={40} isaret="carpi" genislik={760} ogeler={[
        { bas: tYasli, metin: "Older adults", renk: RENK.mercan }]} />
      <Not t={t} bas={tYok} metin="Not studied" x={1180} y={668} boyut={34} agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S14;
