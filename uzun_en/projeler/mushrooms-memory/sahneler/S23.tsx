import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Bağlam: Japonya'da yaşlılar, kendi mutfağı; ABD'ye birebir taşınmayabilir
const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSon = K(2, "The result");
  return (
    <>
      {/* görsel aşağı alınır: üstte başlıklara yer açılır */}
      <AbsoluteFill style={{ backgroundColor: "#F6F4EC" }} />
      <div style={{ position: "absolute", inset: 0, transform: "translateY(130px) scale(0.88)", transformOrigin: "50% 0",
        maskImage: "linear-gradient(to right, transparent, #000 5%, #000 95%, transparent)" }}>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "eating")} metin="THEIR OWN COOKING" capa={[720, 450]} konum={[320, 300]} renk={RENK.koyuYesil} />
      </Kamera>
      </div>
      <Baslik t={t} bas={K(0, "setting")} metin="MIND THE SETTING" x={960} y={170} boyut={88} hiza="orta"
        bitis={K(1, "older people") - 0.1} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "older people")} metin="OLDER PEOPLE IN JAPAN" x={960} y={170} boyut={80} hiza="orta"
        renk={RENK.koyuYesil} bitis={tSon - 0.1} />
      <Baslik t={t} bas={K(2, "not carry")} metin="MAY NOT CARRY OVER EXACTLY" x={960} y={140} boyut={72} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(2, "American kitchen")} metin="TO AN AMERICAN KITCHEN" x={960} y={225} boyut={52} hiza="orta" renk={RENK.lacivert} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};
export default S23;
