// Sahne 45 — dördüncü adım: "her ihtimale karşı" demir hapı alma; üst sınır ve hemokromatoz.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tLimit = K(2, "The safe"), tHemo = K(3, "People with");
  const [sc, al] = pop(t, K(0, "Four"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [20, 15, 1880], [30, 45, 1760])}>
        <Etiket t={t} bas={K(1, "iron pills")} capa={[350, 400]} konum={[200, 150]} metin="IRON PILLS" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 1095, top: 170, width: 110, height: 110, borderRadius: "50%", background: RENK.koyuYesil,
        color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 66,
        transform: `scale(${sc})`, opacity: al * sol(t, tHemo - 0.3) }}>4</div>
      <BaslikBlok t={t} bas={K(1, "Don't take")} bitis={tHemo - 0.3} satirlar={b.satirlar} x={1460} y={370} boyut={120} hiza="orta" />
      <Not t={t} bas={K(1, "just in case")} bitis={tLimit - 0.15} metin="not just in case" x={1460} y={600} boyut={42} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={K(2, "45")} bitis={tHemo - 0.3} vurgu={b.vurgu!} not={b.not} x={1460} y={590} genislik={520} boyut={130} />
      <Not t={t} bas={K(2, "from all sources")} bitis={tHemo - 0.3} metin="from all sources" x={1460} y={845} boyut={32} hiza="orta" genislik={700} />
      <Not t={t} bas={K(2, "unless a doctor")} bitis={tHemo - 0.3} metin="unless a doctor prescribes more" x={1460} y={895} boyut={32} agirlik={800} hiza="orta" genislik={800} />
      <Ikon t={t} bas={tHemo} ad="uyari" x={1460} y={250} boyut={130} zemin={RENK.mercan} />
      <BaslikBlok t={t} bas={K(3, "hemochromatosis")} satirlar={["HEMOCHROMATOSIS"]} x={1460} y={420} boyut={96} hiza="orta" />
      <Not t={t} bas={K(3, "inherited")} metin="inherited iron overload" x={1460} y={500} boyut={44} hiza="orta" genislik={800} />
      <div style={{ opacity: eout(ilerle(t, K(3, "should avoid"), 0.4)) }}>
        <BaslikBlok t={t} bas={K(3, "should avoid")} satirlar={["AVOID IRON PILLS"]} x={1460} y={660} boyut={84} hiza="orta" renkler={[RENK.mercan]} />
      </div>
    </>
  );
};

export default S45;
