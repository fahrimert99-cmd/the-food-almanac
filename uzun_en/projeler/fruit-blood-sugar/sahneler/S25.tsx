// Sahne 25 — ince yazılar: küçük, erken biten, yeni tanı; taze meyve, meyve suyu ve kuru meyve az.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(2, "Participants") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        {t >= gec && (
          <Etiket t={t} bas={K(2, "fresh fruit")} metin="FRESH FRUIT" capa={[1240, 470]} konum={[1580, 330]} renk={RENK.koyuYesil} />
        )}
      </Kamera>
      <Baslik t={t} bas={K(0, "fine print")} bitis={gec} metin="FINE PRINT" x={860} y={200} boyut={92} renk={RENK.koyuYesil} />
      <Liste t={t} x={1330} y={105} aralik={76} boyut={34} isaret="nokta" genislik={560} ogeler={[
        { bas: K(1, "small"), metin: "SMALL TRIAL", renk: RENK.altin, bitis: gec },
        { bas: K(1, "ended early"), metin: "ENDED EARLY", renk: RENK.altin, bitis: gec },
        { bas: K(1, "newly diagnosed"), metin: "NEWLY DIAGNOSED ONLY", renk: RENK.altin, bitis: gec },
      ]} />
        <VurguRozet t={t} bas={K(2, "keep juice")} vurgu="KEEP LOW" not="juice and dried fruit" x={1650} y={545} boyut={66}
          genislik={420} renk={RENK.mercan} />
    </>
  );
};

export default S25;
