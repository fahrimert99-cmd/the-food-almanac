// Sahne 6 — bir onsun içeriği: kalori ve lif (USDA).
import React from "react";
import { Baslik, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "unsalted"), metin: "UNSALTED", y: 500 },
    { bas: K(0, "dry roasted"), metin: "DRY ROASTED", y: 600 },
  ];
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])} />
      <Baslik t={t} bas={K(0, "ounce")} metin="1 OUNCE" x={330} y={370} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: 330, top: h.y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
            <Hap metin={h.metin} renk={RENK.altin} boyut={34} />
          </div>
        );
      })}
      <VurguRozet t={t} bas={K(0, "160")} vurgu="≈160" not="calories" x={1670} y={260} boyut={130} genislik={380} />
      <VurguRozet t={t} bas={K(0, "close to")} vurgu="≈3 g" not="fiber" x={1670} y={560} boyut={130} genislik={380} renk={RENK.yesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "according")} />}
    </>
  );
};

export default S06;
