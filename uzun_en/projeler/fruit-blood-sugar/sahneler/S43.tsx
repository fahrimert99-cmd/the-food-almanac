// Sahne 43 — ham ve olgun muz: glisemik indeks 43 → 74.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, Ikon, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "under-ripe")} capa={[400, 640]} konum={[260, 915]} metin="UNDER-RIPE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "over-ripe")} capa={[800, 640]} konum={[1020, 860]} metin="OVER-RIPE" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      {b.satirlar.map((m, k) => (
        <Baslik key={m} t={t} bas={K(0, "study") + k * 0.18} metin={m} x={1500} y={230 + k * 108} boyut={96} hiza="orta"
          renk={k ? RENK.altin : RENK.koyuYesil} />
      ))}
      <Not t={t} bas={K(0, "ten adults")} metin="10 adults with type 2 diabetes" x={1500} y={420} boyut={34} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={K(0, "43")} vurgu="43" not="under-ripe" x={1310} y={540} genislik={270} renk={RENK.yesil} />
      <Ikon t={t} bas={K(0, "while")} ad="ok" x={1500} y={630} boyut={76} zemin={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "74")} vurgu="74" not="over-ripe" x={1690} y={540} genislik={270} />
      <Not t={t} bas={K(0, "glycemic index")} metin={b.not!} x={1500} y={760} boyut={36} hiza="orta" genislik={600} agirlik={800} />
    </>
  );
};

export default S43;
