// Sahne 17 — ilişki, kanıt değil: başka farklar da rol oynayabilir.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tDiger = K(1, "may differ");
  const tAyar = K(1, "adjusted for");
  const tSinyal = K(2, "signal"), tHukum = K(2, "not a verdict");
  const bitir1 = tDiger - 0.35, bitir2 = c[2].bas - 0.2;
  const [sc, al] = pop(t, tSinyal, 0.5);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "fries")} bitis={bitir1} metin="FRIES" capa={[340, 330]} konum={[230, 170]} renk={RENK.koyuYesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} taraf="sag" genislik={1090} />
      <BaslikBlok t={t} bas={K(0, "links") - 0.1} satirlar={["LINKED,", "NOT PROVEN"]} x={1150} y={220} boyut={110} bitis={bitir1} />
      <Not t={t} bas={K(0, "not proof")} metin="A link does not show that fries cause diabetes" x={1150} y={450} genislik={620} boyut={36} bitis={bitir1} />

      <Not t={t} bas={tDiger} metin="FRY EATERS MAY DIFFER IN OTHER WAYS" x={1150} y={180} genislik={680} boyut={44} agirlik={800} bitis={bitir2} />
      <Not t={t} bas={tAyar} metin="Researchers adjusted for:" x={1150} y={345} boyut={32} renk={RENK.altin} agirlik={800} bitis={bitir2} />
      <Liste t={t} x={1150} y={410} aralik={100} boyut={42} isaret="onay" genislik={620} ogeler={[
        { bas: K(1, "weight"), metin: "Weight", bitis: bitir2 },
        { bas: K(1, "activity"), metin: "Activity", bitis: bitir2 },
        { bas: K(1, "smoking"), metin: "Smoking", bitis: bitir2 },
        { bas: K(1, "much of the diet"), metin: "Much of the diet", bitis: bitir2 },
      ]} />

      {al > 0 && (
        <div style={{ position: "absolute", left: 1150, top: 290, width: 660, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
          background: "#FCF8EC", border: `4px solid ${RENK.koyuYesil}`, borderRadius: 26, padding: "26px 36px", fontFamily: INTER,
          fontWeight: 800, fontSize: 52, color: RENK.koyuYesil, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>A SIGNAL</div>
      )}
      <Ikon t={t} bas={tSinyal + 0.2} ad="onay" x={1730} y={355} />
      <Not t={t} bas={tHukum} metin="Not a verdict on any single meal" x={1260} y={478} genislik={620} boyut={40} agirlik={800} />
      <Ikon t={t} bas={tHukum + 0.2} ad="carpi" zemin={RENK.mercan} x={1195} y={505} />
    </>
  );
};

export default S17;
