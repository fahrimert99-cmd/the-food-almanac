// Sahne 25 — diyabet analizi: küre + sandviç; sağ üstte çalışma büyüklüğü.
import React from "react";
import { Baslik, KaynakEtiketi, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// ölçüm cihazındaki sahte yazıları örten yamalar: [x, y, genişlik, yükseklik]
const YAMALAR: [number, number, number, number][] = [
  [1427, 699, 26, 16], [1403, 735, 40, 25], [1437, 746, 40, 20], [1508, 724, 30, 18], [1491, 751, 36, 23],
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 0, 1850])}>
        {YAMALAR.map(([x, y, w, h], i) => (
          <div key={i} style={{ position: "absolute", left: x - 3, top: y - 2, width: w + 6, height: h + 4, borderRadius: "50%",
            background: "radial-gradient(closest-side, #D3D0CA 0%, #D3D0CA 70%, rgba(211,208,202,0) 100%)" }} />
        ))}
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <Baslik t={t} bas={K(0, "Diabetes")} metin="DIABETES" x={1420} y={130} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "nearly 2 million")} vurgu="≈ 2 MILLION" not="adults pooled · 2024 analysis" x={1420} y={196} genislik={600} boyut={92} />
      <Liste t={t} x={1160} y={390} aralik={56} boyut={30} isaret="onay" genislik={640} ogeler={[
        { bas: K(1, "31 study groups"), metin: "31 STUDY GROUPS" },
        { bas: K(1, "20 countries"), metin: "20 COUNTRIES" },
      ]} />
      <Liste t={t} x={1160} y={502} boyut={30} isaret="onay" genislik={640} ogeler={[
        { bas: K(1, "followed"), metin: "ABOUT 10 YEARS" },
      ]} />
    </>
  );
};

export default S25;
