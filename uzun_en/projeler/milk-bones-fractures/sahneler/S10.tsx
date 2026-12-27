// Sahne 10 — bir bardak süt: kalsiyum + protein; "kırık önler mi?" ve iki tür çalışma.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, INTER, pop, sol } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCa = K(0, "calcium"), tPr = K(0, "protein"), tD = K(0, "added vitamin"), tOb = K(1, "obvious"),
    tPrev = K(1, "prevent"), tRes = K(2, "research"), tTwo = K(2, "two very");
  const bitis = tRes - 0.3;
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={tCa} capa={[920, 640]} konum={[420, 500]} metin="CALCIUM" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={tPr} capa={[930, 760]} konum={[420, 690]} metin="PROTEIN" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={tD} capa={[1040, 580]} konum={[1420, 520]} metin="+ VITAMIN D" renk={RENK.altin} boyut={32} />
        <Not t={t} bas={tD} metin="often added" x={1420} y={565} hiza="orta" genislik={300} boyut={30} />
      </Kamera>
      {/* 2. cümle: sağ üstte soru */}
      <Baslik t={t} bas={tOb} bitis={bitis} metin="SEEMS OBVIOUS:" x={1500} y={170} boyut={52} renk={RENK.gri} hiza="orta" />
      <Baslik t={t} bas={tPrev} bitis={bitis} metin="FEWER BROKEN" x={1500} y={265} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tPrev + 0.2} bitis={bitis} metin="BONES?" x={1500} y={375} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={K(2, "less tidy")} ad="soru" x={1500} y={190} boyut={120} zemin={RENK.altin} />
      {/* 3. cümle: iki tür çalışma */}
      <Baslik t={t} bas={tTwo} metin="TWO KINDS" x={1620} y={680} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tTwo + 0.18} metin="OF STUDY" x={1620} y={770} boyut={76} renk={RENK.koyuYesil} hiza="orta" />
      {[1, 2].map((n, i) => {
        const [sc, al] = pop(t, K(2, "different") + i * 0.35, 0.5);
        return (
          <div key={n} style={{ position: "absolute", left: 1520 + i * 120, top: 840, width: 80, height: 80, borderRadius: "50%",
            background: i ? RENK.koyuYesil : RENK.lacivert, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: INTER, fontWeight: 800, fontSize: 38, transform: `scale(${sc})`, opacity: al * sol(t, 1e9) }}>{n}</div>
        );
      })}
    </>
  );
};

export default S10;
