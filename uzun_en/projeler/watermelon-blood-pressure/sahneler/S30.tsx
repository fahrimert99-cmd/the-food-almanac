// Sahne 30
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, kameraYolu, RENK, SP, eout, ilerle, kelimeZamani, sol, KaynakEtiketi, Liste, Not, VurguRozet } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ek = K(1, "With the supplement");
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={K(1, "main artery")} capa={[440, 270]} konum={[980, 250]} metin="MAIN ARTERY" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "12")} satirlar={s.meta.baslik!.satirlar} x={1530} y={200} boyut={128} hiza="orta" />
      <Liste t={t} x={1220} y={370} aralik={110} boyut={40} isaret="nokta" genislik={660} ogeler={[
        { bas: K(0, "past menopause"), metin: "Past menopause", bitis: ek },
        { bas: K(0, "obesity"), metin: "Obesity", bitis: ek },
        { bas: K(0, "high blood pressure"), metin: "High blood pressure", bitis: ek, renk: RENK.mercan },
      ]} />
      <Not t={t} bas={ek} metin="WITH THE SUPPLEMENT" x={1530} y={350} boyut={34} agirlik={800} hiza="orta" genislik={640} />
      <VurguRozet t={t} bas={K(1, "10 points")} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={1530} y={440} genislik={560} boyut={170} />
      {/* kaynak sağ altta: sol üstte çizimin tepesine biniyor */}
      <div style={{ position: "absolute", left: 1180, top: 0, width: 740 }}><KaynakEtiketi t={t} metin={s.meta.etiket!} y={820} /></div>
    </>
  );
};
export default S30;
