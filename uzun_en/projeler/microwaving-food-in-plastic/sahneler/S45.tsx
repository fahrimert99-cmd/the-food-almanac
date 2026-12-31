// Sahne 45 — mikrodalgaya uygun cam/seramik; bazı çömleklerde kurşun.
import React from "react";
import { Etiket, Ikon, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "Some traditional");
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "glass")} capa={[480, 800]} konum={[260, 600]} metin="GLASS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "ceramic")} capa={[1420, 790]} konum={[1680, 600]} metin="CERAMIC" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "pottery")} capa={[960, 270]} konum={[470, 180]} metin="SOME DECORATIVE POTTERY" renk={RENK.mercan} />
        <Ikon t={t} bas={K(1, "keep food out")} ad="carpi" x={1300} y={130} zemin={RENK.mercan} />
      </Kamera>
      <Liste t={t} x={90} y={150} aralik={104} boyut={34} genislik={640} isaret="onay" ogeler={[
        { bas: K(0, "marked"), metin: "Marked for microwave use", bitis: t2 - 0.2 },
      ]} />
      <Liste t={t} x={90} y={254} boyut={34} genislik={640} isaret="carpi" ogeler={[
        { bas: K(0, "skip anything"), metin: "No metal trim", renk: RENK.mercan, bitis: t2 - 0.2 },
      ]} />
      <VurguRozet t={t} bas={K(1, "leach lead")} vurgu="LEAD" not="can leach into food" x={1610} y={150} genislik={380} renk={RENK.mercan} />
    </>
  );
};

export default S45;
