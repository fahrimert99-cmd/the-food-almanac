// Sahne 39 — sodyum: yarım kap %18, FDA eşikleri cetveli
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, ANTON, pop } from "../kutuphane";

const X0 = 1100, W = 720, Y = 790;
const x = (v: number) => X0 + (v / 25) * W;

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tF = K(2, "FDA"), tH = K(2, "20 percent"), tL = K(2, "5 percent");
  const a = eout(ilerle(t, tF, 0.5));
  const h = eout(ilerle(t, tH, 0.6)), l = eout(ilerle(t, tL, 0.6));
  const [sc, al] = pop(t, tF + 0.3, 0.5);
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(0, "sodium")} capa={[850, 850]} konum={[1010, 700]} bitis={tF - 0.2} metin="SODIUM" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(1, "half cup")} metin={s.meta.baslik!.satirlar[0]} x={1460} y={210} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "regular")} metin="regular 2% cottage cheese" x={1460} y={300} hiza="orta" genislik={700} boyut={34} />
      <VurguRozet t={t} bas={K(1, "18 percent")} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={1460} y={385} genislik={500} boyut={150} renk={RENK.mercan} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={a}>
          <rect x={X0} y={Y} width={W} height={26} rx={13} fill={RENK.lacivert} opacity={0.14} />
          <rect x={x(20)} y={Y} width={(W - (x(20) - X0)) * h} height={26} rx={13} fill={RENK.mercan} />
          <rect x={X0} y={Y} width={(x(5) - X0) * l} height={26} rx={13} fill={RENK.yesil} />
          <polygon points={`${x(18) - 18},${Y - 34} ${x(18) + 18},${Y - 34} ${x(18)},${Y - 4}`} fill={RENK.lacivert} opacity={al} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: x(18), top: Y - 96, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        fontFamily: ANTON, fontSize: 44, color: RENK.lacivert }}>18%</div>
      <Not t={t} bas={tF} metin="FDA guide" x={X0} y={Y - 84} boyut={30} agirlik={800} renk={RENK.altin} />
        <Not t={t} bas={tH} metin="20% or more: HIGH" x={1820} y={Y + 48} hiza="sag" boyut={34} agirlik={800} renk={RENK.mercan} />
        <Not t={t} bas={tL} metin="5% or less: LOW" x={X0} y={Y + 48} boyut={34} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S39;
