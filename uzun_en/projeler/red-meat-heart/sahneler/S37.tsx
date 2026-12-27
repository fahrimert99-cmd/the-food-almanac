import React from "react";
import { AdimAkisi, Etiket, GorselKart, Kamera, KaynakEtiketi, Liste, Ortu, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Sahne 37 — AHA tavsiyesi: etten baklagile, balığa; kırmızı et seçilirse kurallar.
const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "If");
  const a2 = eout(ilerle(t, t2 + 0.1, 0.5));
  const bitis = t2 + 0.15;
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "lentils")} bitis={bitis} capa={[700, 860]} konum={[260, 935]} metin="LENTILS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "nuts")} bitis={bitis} capa={[300, 700]} konum={[230, 450]} metin="NUTS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "fish")} bitis={bitis} capa={[1500, 760]} konum={[1660, 930]} metin="FISH" renk={RENK.yesil} />
      </Kamera>
      {t < t2 + 0.6 && (
        <AdimAkisi t={t} x={960} y={160} boyut={38} numarali={false} adimlar={[
          { bas: K(0, "from meat"), metin: "LESS MEAT", renk: RENK.mercan },
          { bas: K(0, "beans"), metin: "MORE BEANS & FISH", renk: RENK.yesil },
        ]} />
      )}
      <Ortu a={0.94 * a2} />
      <GorselKart t={t} bas={t2 + 0.3} gorsel="tam/31" kirp={[300, 500, 760, 865]} x={1450} y={540} w={560} h={430} aci={2} etiket="RED MEAT" />
      <div style={{ position: "absolute", left: 180, top: 250, opacity: a2, fontFamily: "Inter", fontWeight: 800, fontSize: 38,
        letterSpacing: 5, color: RENK.altin }}>IF YOU WANT RED MEAT</div>
      <Liste t={t} x={180} y={360} aralik={140} boyut={56} isaret="onay" genislik={900} ogeler={[
        { bas: K(1, "lean cuts"), metin: "Choose lean cuts" },
        { bas: K(1, "avoid"), metin: "Avoid processed forms" },
        { bas: K(1, "limit"), metin: "Limit the portion" },
      ]} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S37;
