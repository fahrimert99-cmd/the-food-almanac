// NCCIH: diğer takviyelerde kanıt sonuç çıkarmaya yetmiyor.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani , pop, sol } from "../kutuphane";

// Kelimeyle gelen hap (x,y = merkez)
const SHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "supplements")} capa={[1300, 720]} konum={[1640, 545]} metin="OTHER SUPPLEMENTS" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0, 0.6))} taraf="sol" genislik={1100} opak={0.97} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "National Institutes")} metin="National Institutes of Health" x={70} y={170} boyut={40} agirlik={800} />
      <Not t={t} bas={K(0, "complementary")} metin="Center for complementary health" x={70} y={228} boyut={34} />
      <BaslikBlok t={t} bas={K(0, "too limited")} satirlar={["EVIDENCE", "TOO LIMITED"]} x={66} y={420} boyut={110}
        renkler={[RENK.lacivert, RENK.mercan]} />
      <Not t={t} bas={K(0, "reach")} metin="to reach conclusions" x={72} y={610} boyut={40} agirlik={800} />
      <Not t={t} bas={K(0, "other than")} metin="NOT COUNTING" x={72} y={720} boyut={28} agirlik={800} renk={RENK.altin} />
      <SHap t={t} bas={K(0, "glucosamine")} x={230} y={810} metin="GLUCOSAMINE" renk={RENK.yesil} />
      <SHap t={t} bas={K(0, "chondroitin")} x={560} y={810} metin="CHONDROITIN" renk={RENK.yesil} />
    </>
  );
};

export default S40;
