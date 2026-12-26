// Sahne 25 — 2002 derlemesi: görsel solda, bulgular sağ sütunda.
import React from "react";
import { Baslik, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, AdimAkisi, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

// kitap sırtlarındaki sahte yazıları örten boya lekeleri (x, y, rx, ry, renk)
const LEKE: [number, number, number, number, string][] = [
  [566, 652, 34, 40, "#c29c62"], [285, 448, 34, 42, "#83a08c"], [374, 468, 22, 36, "#83a08c"],
  [272, 537, 30, 40, "#c59a6c"], [300, 640, 22, 26, "#a87a7c"],
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[1].bas - 0.3;
  const kenar = (st: React.CSSProperties, yon: string) => (
    <div style={{ position: "absolute", ...st, background: `linear-gradient(to ${yon}, ${kagit(1)}, ${kagit(0)})` }} />
  );
  return (
    <>
      <Kamera gorsel="tam/25" sinirla={false} pencere={kameraYolu(t, s.sure, [170, -100, 2320], [190, -70, 2230])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs><filter id="lk25"><feGaussianBlur stdDeviation="5" /></filter></defs>
          {LEKE.map(([x, y, rx, ry, r], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={r} opacity={0.93} filter="url(#lk25)" />)}
        </svg>
        {kenar({ left: 0, top: 0, width: 1920, height: 90 }, "bottom")}
        {kenar({ left: 0, bottom: 0, width: 1920, height: 80 }, "top")}
        {kenar({ right: 0, top: 0, width: 140, height: 1080 }, "left")}
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "Temme")} />}
      <VurguRozet t={t} bas={K(0, "16 studies")} bitis={gecis} vurgu="16" not="studies reviewed · 2002" x={1610} y={130} genislik={440} boyut={130} />
      <Not t={t} bas={K(0, "Western populations")} bitis={gecis} metin="Western populations" x={1610} y={400} hiza="orta" genislik={560} boyut={36} agirlik={800} />
      <Not t={t} bas={K(0, "adequate iron stores")} bitis={gecis} metin="with adequate iron stores" x={1610} y={450} hiza="orta" genislik={560} boyut={34} />
      <Baslik t={t} bas={K(0, "did not appear")} bitis={gecis} metin="TEA: NO APPARENT" x={1610} y={620} boyut={68} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "affect iron status")} bitis={gecis} metin="EFFECT ON STATUS" x={1610} y={710} boyut={68} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "Iron status")} metin="IRON STATUS" x={1610} y={300} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "how much iron")} metin="how much iron the body has" x={1610} y={390} hiza="orta" genislik={560} boyut={34} />
      <AdimAkisi t={t} x={1610} y={520} boyut={34} numarali={false} adimlar={[{ bas: K(1, "in reserve"), metin: "IN RESERVE", renk: RENK.altin }]} />
      <AdimAkisi t={t} x={1610} y={630} boyut={34} numarali={false} adimlar={[{ bas: K(1, "in use"), metin: "IN USE", renk: RENK.yesil }]} />
    </>
  );
};

export default S25;
