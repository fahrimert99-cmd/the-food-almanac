import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Albümün boş sağ sayfasına yazılır
const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  const t2 = K(1, "The size"), t3 = K(2, "Trials");
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1860])}>
        <Etiket t={t} bas={K(0, "Blueberries")} bitis={t3 - 0.2} capa={[230, 180]} konum={[580, 66]} metin="BLUEBERRIES" renk={RENK.altin} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} y={885} />}
      <BaslikBlok t={t} bas={K(0, "episodic") - 0.1} satirlar={["EPISODIC", "MEMORY"]} x={1466} y={225} boyut={92} hiza="orta" bitis={t2 - 0.15} />
      <Liste t={t} x={1160} y={460} aralik={110} boyut={40} isaret="nokta" genislik={640}
        ogeler={[{ bas: K(0, "word list"), metin: "A word list", bitis: t2 - 0.15 }, { bas: K(0, "earlier today"), metin: "Earlier today", bitis: t2 - 0.15 }]} />
      <BaslikBlok t={t} bas={t2} satirlar={b.satirlar} x={1466} y={260} boyut={130} hiza="orta" bitis={t3 - 0.15} />
      <Not t={t} bas={t2 + 0.5} metin={b.not!} x={1466} y={500} hiza="orta" boyut={44} agirlik={800} genislik={620} bitis={t3 - 0.15} />
      <VurguRozet t={t} bas={K(2, "cannot tell")} vurgu="?" not="what happens over many years" x={1466} y={330} boyut={200} genislik={560} renk={RENK.lacivert} />
      <Not t={t} bas={t3} metin="TRIALS LIKE THESE" x={1466} y={230} hiza="orta" boyut={40} agirlik={800} renk={RENK.altin} genislik={620} />
    </>
  );
};

export default S27;
