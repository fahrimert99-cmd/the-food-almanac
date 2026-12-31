import React from "react";
import { Baslik, Etiket, Kamera, Not, Parcaciklar, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Mikroskop ortada: önce hücreler ve parçacıklar, sonra 100 noktadan 23'ü canlı
const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[1].bas - 0.2;
  const tCanli = K(1, "23 percent"), tHala = K(1, "still alive");
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 45, 1800])}>
        <Etiket t={t} bas={K(0, "kidney cells")} bitis={son} capa={[830, 810]} konum={[370, 740]} metin="KIDNEY CELLS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "collected particles")} bitis={son} capa={[1080, 780]} konum={[1550, 640]} metin="COLLECTED PARTICLES" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(0, "collected")} kaynak={[1500, 660]} hedef={[950, 805]} adet={26} hedefYayilma={90} renk={RENK.altin} tohum="s9" />
      </Kamera>
      <Baslik renk={RENK.lacivert} t={t} bas={K(1, "highest dose")} metin="HIGHEST DOSE" x={390} y={340} boyut={90} hiza="orta" />
      <VurguRozet t={t} bas={tCanli} vurgu="23%" not="of cells still alive after two days" x={390} y={430} genislik={520} boyut={160} renk={RENK.mercan} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 100 }, (_, i) => {
          const a = eout(ilerle(t, K(1, "only") + i * 0.004, 0.3));
          const canli = i >= 77;
          const p = eout(ilerle(t, tHala, 0.6));
          return <circle key={i} cx={1340 + (i % 10) * 52} cy={230 + Math.floor(i / 10) * 52} r={19} opacity={a}
            fill={canli && p > 0.3 ? RENK.koyuYesil : "#C9C2B4"} />;
        })}
      </svg>
      <Not t={t} bas={tHala} metin="STILL ALIVE: 23 IN 100" x={1574} y={750} boyut={32} agirlik={800} renk={RENK.koyuYesil} hiza="orta" genislik={560} />
    </>
  );
};

export default S09;
