// Sahne 36 — Women's Health Initiative: 72.342 kadın, ~12 yıl, +%26 kalça kırığı riski.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sayac,
  sol, ANTON, INTER } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const n = K(0, "72,342"), y = K(0, "12 years"), cikis = K(1, "Those") - 0.2;
  const a = eout(ilerle(t, n, 0.4)) * sol(t, cikis);
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1820])}>
        <Etiket t={t} bas={K(1, "two soft drinks")} capa={[665, 240]} konum={[900, 130]} metin="OVER 2 A DAY" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={860} />
      <BaslikBlok t={t} bas={K(0, "Women's")} satirlar={b.satirlar} x={1500} y={200} boyut={92} hiza="orta" />
      <div style={{ position: "absolute", left: 1200, width: 600, top: 440, textAlign: "center", opacity: a }}>
        <div style={{ fontFamily: ANTON, fontSize: 120, color: RENK.altin }}>{Number(sayac(t, n, 72342)).toLocaleString("en-US")}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>women after menopause</div>
      </div>
      <Not t={t} bas={y} bitis={cikis} metin="followed about 12 years" x={1500} y={690} hiza="orta" genislik={600} boyut={36} />
      <VurguRozet t={t} bas={K(1, "26 percent")} vurgu={b.vurgu!} not={b.not} x={1500} y={440} genislik={500} boyut={150} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "hip fracture")} metin="higher risk of hip fracture" x={1500} y={730} hiza="orta" genislik={600} boyut={36} agirlik={800} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S36;
