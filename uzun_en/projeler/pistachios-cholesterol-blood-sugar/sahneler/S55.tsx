// Sahne 55: kabuklu fıstık — 140 öğrencilik çalışma, 211'e karşı 125 kalori
import React from "react";
import { Baslik, CubukGrafik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b211 = K(1, "211") - 0.65, b125 = K(1, "took in 125") - 0.05;
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "in the shell")} capa={[840, 790]} konum={[970, 660]} metin="IN THE SHELL" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "in the shell")} metin="IN THE SHELL" x={1440} y={150} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "140")} metin="140 college students · calories eaten" x={1440} y={220} hiza="orta" genislik={800} />
      {t >= K(1, "those offered") - 0.3 && (
        <CubukGrafik t={t} bas={K(1, "those offered")} x={1180} y={490} w={680} h={340} maks={243} cubuklar={[
          { etiket: "SHELLED", deger: 211, metin: "211", renk: RENK.mercan, bas: b211 },
          { etiket: "IN SHELL", deger: 125, metin: "125", renk: RENK.yesil, bas: b125 },
        ]} />
      )}
      <VurguRozet t={t} bas={K(1, "125") + 0.25} vurgu="−41%" not="calories eaten" x={1630} y={300} genislik={300} boyut={92} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "study")} />}
    </>
  );
};

export default S55;
