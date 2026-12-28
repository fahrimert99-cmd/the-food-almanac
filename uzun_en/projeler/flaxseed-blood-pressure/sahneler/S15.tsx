// Sahne 15 — asıl mesele: çalışmalar birbirini tutmuyor; 3 puan kaba bir ortalama.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Ortu, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tFark = K(1, "disagreed"), tSen = c[3].bas;
  const pO = eout(ilerle(t, tSen - 0.15, 0.6));
  const cikis = tSen - 0.2;
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 17, 1860])}>
        <Etiket t={t} bas={K(2, "clear effect")} bitis={cikis} capa={[1190, 300]} konum={[1190, 110]} metin="CLEAR EFFECT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "much less")} bitis={cikis} capa={[590, 300]} konum={[330, 120]} metin="MUCH LESS" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "catch")} bitis={tFark - 0.1} metin="THE CATCH" x={960} y={100} boyut={100} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={tFark} bitis={K(2, "Some found") - 0.1} metin="TRIALS DISAGREED" x={960} y={100} boyut={96} renk={RENK.lacivert} hiza="orta" />
      {t < tSen + 0.4 && (
        <div style={{ opacity: 1 - pO }}>
          <AdimAkisi t={t} x={700} y={900} boyut={36} numarali={false} adimlar={[{ bas: K(2, "3 points"), metin: "3 POINTS = ROUGH AVERAGE", renk: RENK.altin }]} />
          <AdimAkisi t={t} x={1280} y={900} boyut={36} numarali={false} adimlar={[{ bas: K(2, "not a promise"), metin: "NOT A PROMISE", renk: RENK.mercan }]} />
        </div>
      )}
      <Ortu a={0.9 * pO} />
      <Baslik t={t} bas={tSen} metin="YOUR OWN RESULT" x={960} y={360} boyut={112} renk={RENK.koyuYesil} hiza="orta" />
      {pO > 0 && ([
        ["larger", "LARGER", RENK.yesil, 470],
        ["smaller", "SMALLER", RENK.altin, 790],
        ["nothing", "NOTHING YOU CAN NOTICE", RENK.mercan, 1340],
      ] as const).map(([ifade, metin, renk, x]) => (
        <AdimAkisi key={metin} t={t} x={x} y={580} boyut={40} numarali={false} adimlar={[{ bas: K(3, ifade), metin, renk }]} />
      ))}
    </>
  );
};

export default S15;
