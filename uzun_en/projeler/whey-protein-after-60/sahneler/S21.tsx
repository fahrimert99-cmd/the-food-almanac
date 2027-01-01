import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const islev = K(2, "physical");
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])}>
        {/* şişedeki bozuk etiket: temiz etiket */}
        <div style={{ position: "absolute", left: 785, top: 757, width: 80, height: 104, background: "#F4F1E8",
          borderTop: "3px solid #3A3A40", borderBottom: "3px solid #3A3A40", borderRadius: 6, display: "flex",
          alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 23, color: "#2A2A30" }}>WHEY</div>
        <Etiket t={t} bas={K(2, "walking")} capa={[450, 870]} konum={[420, 640]} renk={RENK.koyuYesil} metin="WALKING SPEED" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={K(0, "30")} bitis={K(1, "Taken") - 0.2} vurgu="30 TRIALS" not="whey in older adults" x={1440} y={360} genislik={560} />
      <Not t={t} bas={K(1, "Taken")} metin="Whey alone, everyone pooled" x={1440} y={180} hiza="orta" genislik={760} boyut={40} agirlik={800} />
      <Liste t={t} x={1160} y={280} boyut={34} isaret="nokta" genislik={720} ogeler={[
        { bas: K(1, "lean"), metin: "LEAN MASS: NO CLEAR CHANGE", renk: RENK.gri },
        { bas: K(1, "strength"), metin: "STRENGTH: NO CLEAR CHANGE", renk: RENK.gri },
        { bas: islev, metin: "PHYSICAL FUNCTION: BETTER", renk: RENK.yesil },
      ]} />
      <BaslikBlok t={t} bas={K(2, "mainly")} satirlar={s.meta.baslik!.satirlar} x={1440} y={660} boyut={120} hiza="orta" />
    </>
  );
};
export default S21;
