// Sahne 26 — takvim ve kum saati: denemeler saatleri ölçtü, yılları değil.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYil = K(1, "hours"), tSoz = K(2, "nobody");
  const soru = [
    { metin: "A1C", bas: K(0, "A 1 C") },
    { metin: "DIABETES RISK", bas: K(0, "risk of diabetes") },
  ];
  const aB = eout(ilerle(t, K(0, "years of late"), 0.5)) * sol(t, tYil);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 25, 1840])}>
        {/* takvimdeki bozuk rakamlar boş sayfayla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="220,600 630,535 693,762 280,842" fill="#FBFAF5" stroke="#FBFAF5" strokeWidth={8} strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={K(1, "hours")} capa={[800, 330]} konum={[950, 180]} metin="HOURS" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "years")} capa={[420, 690]} konum={[430, 370]} metin="NOT YEARS" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <div style={{ position: "absolute", left: 1140, width: 700, top: 250, textAlign: "center", opacity: aB, fontFamily: INTER,
        fontWeight: 800, fontSize: 34, letterSpacing: 3, color: RENK.lacivert }}>YEARS OF LATE DINNERS</div>
      {soru.map((o, i) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        const a = al * sol(t, tYil);
        return (
          <React.Fragment key={o.metin}>
            <Ikon t={t} bas={o.bas} bitis={tYil} ad="soru" x={1240} y={400 + i * 150} zemin={RENK.altin} />
            <div style={{ position: "absolute", left: 1320, top: 366 + i * 150, opacity: a, transform: `scale(${sc})`,
              transformOrigin: "0 50%", fontFamily: INTER, fontWeight: 800, fontSize: 48, color: RENK.murekkep, whiteSpace: "nowrap" }}>{o.metin}</div>
          </React.Fragment>
        );
      })}
      <BaslikBlok t={t} bas={tYil} satirlar={s.meta.baslik!.satirlar} x={1490} y={360} boyut={130} hiza="orta" />
      <Not t={t} bas={tSoz} metin="No honest promise that an earlier supper will fix your numbers" x={1490} y={650} hiza="orta"
        genislik={620} boyut={36} />
    </>
  );
};

export default S26;
