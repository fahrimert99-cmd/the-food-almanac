// Sahne 22 — küçük çekirdekli meyveler, patlamış mısır ve mısır: daha yüksek risk yok.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Liste, Not, Panel, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tMeyve = K(0, "Fresh fruits"), tYok = K(0, "no higher risk");
  const tPat = K(1, "popcorn"), tMisir = K(1, "corn was"), tDusuk = K(1, "lower risk");
  const cik = K(2, "If you") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 20, 1880], [0, 30, 1800])}>
        {/* süzgeç sapındaki sahte yazı metal rengiyle örtülür */}
        <div style={{ position: "absolute", left: 835, top: 147, width: 150, height: 30, transform: "rotate(-39deg)",
          background: "#C9C9BF", borderRadius: 15, filter: "blur(3px)" }} />
        <Etiket t={t} bas={K(2, "strawberries")} capa={[610, 215]} konum={[930, 75]} renk={RENK.altin} metin="STRAWBERRIES" />
        <Etiket t={t} bas={K(2, "kiwi")} capa={[300, 700]} konum={[190, 930]} renk={RENK.altin} metin="KIWI" />
      </Kamera>
      <Panel a={1} taraf="sag" genislik={860} opak={0.97} />
      <div style={{ opacity: sol(t, cik) }}>
        <BaslikBlok t={t} bas={tMeyve} satirlar={s.meta.baslik?.satirlar ?? ["BERRIES", "AND CORN"]} x={1530} y={220} boyut={112} hiza="orta" />
        <Liste t={t} x={1230} y={460} aralik={140} boyut={36} isaret="onay" genislik={640} ogeler={[
          { bas: tYok, metin: "SMALL-SEED FRUITS: NO HIGHER RISK" },
          { bas: tPat, metin: "POPCORN: NO HIGHER RISK" },
          { bas: tMisir, metin: "CORN", renk: RENK.altin },
        ]} />
        <Not t={t} bas={tDusuk - 0.5} metin="linked with slightly lower risk" x={1320} y={790} boyut={32} />
      </div>
      <Not t={t} bas={cik + 0.3} metin="IF YOU GAVE UP" x={1500} y={300} hiza="orta" genislik={640} boyut={36} agirlik={800} renk={RENK.altin} />
      <Baslik t={t} bas={K(2, "strawberries")} metin="STRAWBERRIES" x={1500} y={420} boyut={96} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(2, "kiwi")} metin="OR KIWI" x={1500} y={535} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(2, "because")} metin="because of the seeds" x={1500} y={620} hiza="orta" genislik={640} boyut={38} />
      <Baslik t={t} bas={K(2, "worth knowing")} metin="WORTH KNOWING" x={1500} y={760} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S22;
