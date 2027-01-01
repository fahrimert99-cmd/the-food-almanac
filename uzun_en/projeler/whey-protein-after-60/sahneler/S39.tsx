// Sahne 39 — ölçü: sınır California standardı; bitkisel ~9 kat; bağımsız mühür.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, Ortu, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tMuhur = K(3, "seal");
  const aO = eout(ilerle(t, K(0, "proportion") - 0.25, 0.4)) * sol(t, c[2].bas - 0.4);
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        {/* sağdaki kefeyi kâğıtla örter: yazılar için boş alan */}
        <div style={{ position: "absolute", inset: 0, opacity: eout(ilerle(t, c[2].bas, 0.6)),
          background: `linear-gradient(to right, ${kagit(0)} 1200px, ${kagit(0.97)} 1330px)` }} />
        <Etiket t={t} bas={K(2, "plant")} capa={[1130, 860]} konum={[1560, 930 - 60]} metin="PLANT BASED" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(2, "whey")} capa={[640, 500]} konum={[250, 420]} metin="WHEY" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Ortu a={0.9 * aO} />
      <BaslikBlok t={t} bas={K(0, "proportion")} satirlar={["IN PROPORTION"]} x={960} y={300} boyut={100} hiza="orta" bitis={c[2].bas - 0.4} />
      <Not t={t} bas={K(1, "California")} metin="A California standard, very strict" x={960} y={500} hiza="orta" genislik={1100} boyut={46}
        agirlik={800} bitis={c[2].bas - 0.4} />
      <Not t={t} bas={K(1, "not a federal")} metin="Not a federal legal limit" x={960} y={590} hiza="orta" genislik={1100} boyut={46}
        renk={RENK.koyuYesil} agirlik={800} bitis={c[2].bas - 0.4} />
      {/* sağ üstte boş alan: dokuz kat */}
      <div style={{ opacity: sol(t, tMuhur - 0.4) }}>
        <BaslikBlok t={t} bas={K(2, "nine times")} satirlar={["ABOUT 9×"]} x={1600} y={300} boyut={110} hiza="orta" renkler={[RENK.mercan]} />
        <Not t={t} bas={K(2, "more lead")} metin="more lead on average, plant vs. whey" x={1600} y={390} hiza="orta" genislik={480} boyut={32} />
      </div>
      <Ikon t={t} bas={tMuhur} ad="onay" x={1600} y={270} boyut={140} />
      <Not t={t} bas={K(3, "independent tester")} metin="Independent tester seal" x={1600} y={370} hiza="orta" genislik={520} boyut={34} agirlik={800} />
      <BaslikBlok t={t} bas={K(3, "NSF")} satirlar={["SUCH AS NSF"]} x={1600} y={480} boyut={64} hiza="orta" renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S39;
