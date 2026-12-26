// Sahne 28 — Framingham: yaşlı katılımcılar; görsel solda, bulgu sağdaki boş kâğıtta.
import React from "react";
import { Baslik, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, AdimAkisi, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler, b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [40, 18, 1690], [45, 24, 1660])}>
        {/* görselin sağ kenarı kâğıda erir; alttaki karalama yazı pencere dışında */}
        <div style={{ position: "absolute", left: 960, top: 0, width: 120, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 85%, ${kagit(0)})` }} />
        {/* sandalyedeki harf benzeri iz */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs><filter id="lk28"><feGaussianBlur stdDeviation="4" /></filter></defs>
          <ellipse cx={356} cy={912} rx={24} ry={24} fill="#7e5f44" opacity={0.95} filter="url(#lk28)" />
        </svg>
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "One study")} />}
      <Baslik t={t} bas={K(0, "note of caution")} bitis={c[1].bas - 0.2} metin="A NOTE OF" x={1490} y={420} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "caution")} bitis={c[1].bas - 0.2} metin="CAUTION" x={1490} y={560} boyut={140} hiza="orta" renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "634")} vurgu="634" not="Framingham Heart Study" x={1490} y={130} genislik={520} boyut={110} />
      <Baslik t={t} bas={K(1, "aged")} metin={b.satirlar[0]} x={1490} y={390} boyut={70} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "67")} metin={b.satirlar[1]} x={1490} y={480} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={1490} y={640} boyut={38} numarali={false} adimlar={[{ bas: K(1, "drank more coffee"), metin: "MORE COFFEE", renk: RENK.altin }]} />
      <Not t={t} bas={K(1, "tended")} metin="tended to have" x={1490} y={700} hiza="orta" genislik={500} boyut={34} />
      <AdimAkisi t={t} x={1490} y={800} boyut={38} numarali={false} adimlar={[{ bas: K(1, "lower iron"), metin: "LOWER IRON STORES", renk: RENK.mercan }]} />
    </>
  );
};

export default S28;
