// Sahne 52 — buzdolabında marine et; çiğ ete değen sıvıyı kaynatmadan kullanma.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, Liste, Not, Panel, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1830])}>
        {/* sol alttaki sahte yazı */}
        <div style={{ position: "absolute", left: 355, top: 800, width: 100, height: 190,
          background: `radial-gradient(closest-side, ${kagit(1)} 70%, ${kagit(0)})` }} />
        <Etiket t={t} bas={K(0, "refrigerator")} capa={[790, 700]} konum={[260, 420]} metin="REFRIGERATOR" renk={RENK.koyuYesil} boyut={30} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={860} opak={1} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "Marinate")} metin="MARINATING" x={1320} y={190} boyut={34} renk={RENK.altin} agirlik={800} />
      <Liste t={t} x={1320} y={260} boyut={36} isaret="onay" genislik={560} ogeler={[{ bas: K(0, "refrigerator"), metin: "IN THE FRIDGE" }]} />
      <Liste t={t} x={1320} y={350} boyut={36} isaret="carpi" genislik={560} ogeler={[{ bas: K(0, "not on the counter"), metin: "NOT ON THE COUNTER", renk: RENK.mercan }]} />
      <Not t={t} bas={K(1, "don't reuse")} metin="RAW-MEAT LIQUID" x={1320} y={520} boyut={34} renk={RENK.altin} agirlik={800} />
      <Liste t={t} x={1320} y={590} boyut={36} isaret="carpi" genislik={560} ogeler={[{ bas: K(1, "reuse"), metin: "DON'T REUSE IT", renk: RENK.mercan }]} />
      <Liste t={t} x={1320} y={680} boyut={36} isaret="onay" genislik={560} ogeler={[{ bas: K(1, "unless"), metin: "UNLESS BOILED FIRST" }]} />
    </>
  );
};

export default S52;
