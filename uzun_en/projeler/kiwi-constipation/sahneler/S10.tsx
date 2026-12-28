// Sahne 10 — Michigan çalışması: kimler katıldı, "tam" dışkılama ne demek.
import React from "react";
import { Baslik, Hap, KaynakEtiketi, Kamera, Panel, RENK, SP, VurguRozet, Not, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.15, b2 = c[2].bas - 0.15;
  const [sk, ak] = pop(t, K(0, "long lasting"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])} />
      <Baslik t={t} bas={K(0, "Michigan")} bitis={b1} metin="MICHIGAN, USA" x={80} y={180} boyut={84} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "Samuel")} bitis={b1} metin="Samuel Chey and colleagues" x={84} y={240} boyut={34} />
      <div style={{ position: "absolute", left: 80, top: 310, transform: `scale(${sk})`, transformOrigin: "0% 50%", opacity: ak * sol(t, b1) }}>
        <Hap metin="LONG LASTING CONSTIPATION" renk={RENK.mercan} boyut={28} />
      </div>
      <Panel a={eout(ilerle(t, b1, 0.5))} taraf="sol" genislik={720} />
      <VurguRozet t={t} bas={K(1, "three or fewer")} bitis={b2} vurgu="≤ 3" not="complete bowel movements a week" x={330} y={300} genislik={540} boyut={150} />
      <Baslik t={t} bas={K(2, "complete bowel")} metin="“COMPLETE”" x={80} y={360} boyut={110} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "leaves you")} metin="means one that leaves you feeling finished" x={84} y={440} boyut={42} genislik={500} />
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
    </>
  );
};

export default S10;
