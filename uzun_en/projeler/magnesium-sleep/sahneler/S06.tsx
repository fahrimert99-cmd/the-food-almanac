// Sahne 6: kalp ve sinir gravürü; sağda 300+ ve görev başlıkları
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  const t2 = K(1, "It helps");
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        <Etiket t={t} bas={K(1, "muscles")} capa={[965, 340]} konum={[960, 180]} metin="MUSCLES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "nerves")} capa={[930, 690]} konum={[960, 915]} metin="NERVES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "heartbeat")} capa={[350, 790]} konum={[190, 915]} metin="HEART" renk={RENK.lacivert} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "300")} bitis={t2 - 0.1} vurgu="300+" not="chemical reactions" x={1530} y={360} genislik={520} boyut={150} />
      {b.satirlar.map((ad, i) => (
        <Baslik key={ad} t={t} bas={K(1, ["muscles", "nerves", "heartbeat"][i])} metin={ad} x={1530} y={280 + i * 130} boyut={110} hiza="orta"
          renk={i === 2 ? RENK.koyuYesil : RENK.lacivert} />
      ))}
      <Not t={t} bas={K(1, "immune system")} metin="+ supports the immune system" x={1530} y={650} boyut={36} hiza="orta" genislik={700} agirlik={800} />
      <Not t={t} bas={K(1, "steady")} metin="helps keep the heartbeat steady" x={1530} y={720} boyut={32} hiza="orta" genislik={700} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S06;
