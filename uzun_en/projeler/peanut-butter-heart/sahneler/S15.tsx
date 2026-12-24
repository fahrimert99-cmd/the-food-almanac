// Sahne 15 — farklı bir çalışma: Güneydoğu ABD (düşük gelirli) ve Şanghay.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t72 = K(0, "72,000"), t134 = K(0, "134,000");
  const tOte = K(1, "beyond nurses"), tFark = K(1, "very different");
  const degis = c[1].bas - 0.1;
  const not = (bas: number, y: number, metin: string) => (
    <div style={{ position: "absolute", left: 40, width: 520, top: y, textAlign: "center", opacity: eout(ilerle(t, bas, 0.5)),
      fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>{metin}</div>
  );
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={degis + 0.3} capa={[800, 540]} konum={[860, 890]} metin="PEANUTS" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} taraf="sol" genislik={680} opak={0.9} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "different study")} bitis={degis} metin="A DIFFERENT STUDY" x={300} y={180} boyut={62} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={t72} bitis={degis} vurgu="≈72,000" not="Americans in the Southeast" x={300} y={260} genislik={500} />
      {t < degis && not(K(0, "low income"), 470, "mostly low income")}
      <VurguRozet t={t} bas={t134} bitis={degis} vurgu="134,000" not="adults in Shanghai" x={300} y={590} genislik={500} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tOte} metin="BEYOND" x={300} y={300} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tOte + 0.2} metin="NURSES & DOCTORS" x={300} y={430} boyut={62} renk={RENK.lacivert} hiza="orta" />
      {not(tFark, 580, "very different")}
      <Baslik t={t} bas={K(1, "lives")} metin="LIVES & DIETS" x={300} y={690} boyut={84} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S15;
