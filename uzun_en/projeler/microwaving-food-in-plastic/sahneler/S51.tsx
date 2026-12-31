// Sahne 51 — artan yemek 165°F.
import React from "react";
import { Baslik, Kamera, KaynakEtiketi, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 14, 1800])} />
      {/* kaynak sağ altta: sol üstte termometre kadranı var */}
      <div style={{ position: "absolute", left: 1144, top: 0, width: 760, whiteSpace: "nowrap" }}>
        <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "Department")} y={885} />
      </div>
      <Baslik t={t} bas={K(0, "leftovers")} metin="LEFTOVERS" x={1440} y={190} boyut={110} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "165")} vurgu="165°F" not="reheat to this temperature" x={1440} y={275} genislik={480} boyut={140} />
      <Liste t={t} x={1200} y={530} aralik={84} boyut={38} genislik={660} ogeler={[
        { bas: K(1, "Cover"), metin: "COVER" },
        { bas: K(1, "stir"), metin: "STIR" },
        { bas: K(1, "turn"), metin: "TURN THE DISH" },
        { bas: K(1, "check several"), metin: "CHECK SEVERAL SPOTS", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S51;
