// Sahne 11 — çapraz (crossover) deney düzeni.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Hap, Kamera, KaynakEtiketi, Not, Ortu, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGrup = K(0, "small group"), tOgun = K(0, "same meal"), tAir = K(1, "air fryer"), tDeep = K(1, "deep fryer"), tRast = K(1, "random order");
  const tCross = K(2, "crossover"), tHer = K(3, "each person"), tIki = K(3, "both meals"), tFark = K(3, "differences");
  const pO = eout(ilerle(t, tCross - 0.4, 0.6));
  const [sg, ag] = pop(t, tGrup, 0.5);
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        {/* cihazlardaki sahte yazılar örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="610,279 688,265 692,301 614,316" fill="#3a3a38" />
          <ellipse cx={560} cy={258} rx={20} ry={7} fill="#bdbab0" />
          <ellipse cx={598} cy={250} rx={16} ry={6} fill="#bdbab0" />
          <ellipse cx={634} cy={239} rx={16} ry={6} fill="#bdbab0" />
          <defs>
            <radialGradient id="tencereYama">
              <stop offset="0.6" stopColor="#c6c7c0" />
              <stop offset="1" stopColor="#c6c7c0" stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={1308} cy={472} rx={52} ry={31} fill="url(#tencereYama)" />
          <ellipse cx={1284} cy={497} rx={17} ry={19} fill="url(#tencereYama)" />
        </svg>
        <Etiket t={t} bas={tOgun} bitis={tCross - 0.4} capa={[520, 850]} konum={[190, 700]} metin="SAME MEAL" renk={RENK.altin} />
        <Etiket t={t} bas={tOgun + 0.15} bitis={tCross - 0.4} capa={[1400, 820]} konum={[1735, 690]} metin="SAME MEAL" renk={RENK.altin} />
        <Etiket t={t} bas={tAir} bitis={tCross - 0.4} capa={[330, 330]} konum={[240, 190]} metin="AIR FRYER" renk={RENK.yesil} />
        <Etiket t={t} bas={tDeep} bitis={tCross - 0.4} capa={[1250, 540]} konum={[960, 360]} metin="DEEP FRYER" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 62, transform: `translate(-50%,0) scale(${sg})`, opacity: ag * (1 - pO), whiteSpace: "nowrap" }}>
        <Hap metin="SMALL GROUP · YOUNG, HEALTHY ADULTS" renk={RENK.lacivert} boyut={26} />
      </div>
      <Not t={t} bas={tRast} metin="RANDOM ORDER" x={960} y={150} hiza="orta" boyut={40} agirlik={800} renk={RENK.koyuYesil} bitis={tCross - 0.4} />
      <Ortu a={0.95 * pO} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={tCross} metin="CROSSOVER TRIAL" x={960} y={220} boyut={128} renk={RENK.koyuYesil} hiza="orta" />
      {pO > 0 && (
        <>
          <Not t={t} bas={tHer} metin="PERSON A" x={260} y={418} boyut={36} agirlik={800} />
          <AdimAkisi t={t} x={1120} y={440} boyut={36} numarali={false} adimlar={[
            { bas: tIki, metin: "AIR FRYER", renk: RENK.yesil }, { bas: tIki + 0.35, metin: "DEEP FRYER", renk: RENK.mercan }]} />
          <Not t={t} bas={tHer + 0.2} metin="PERSON B" x={260} y={558} boyut={36} agirlik={800} />
          <AdimAkisi t={t} x={1120} y={580} boyut={36} numarali={false} adimlar={[
            { bas: tIki + 0.2, metin: "DEEP FRYER", renk: RENK.mercan }, { bas: tIki + 0.55, metin: "AIR FRYER", renk: RENK.yesil }]} />
          <Not t={t} bas={tFark} metin="Differences between people matter less" x={960} y={720} hiza="orta" boyut={42} agirlik={800} renk={RENK.koyuYesil} genislik={1100} />
        </>
      )}
    </>
  );
};

export default S11;
