// Sahne 44 — bölüm kartı: güvenlik (PART 5)
import { BolumKarti, Hap, kelimeZamani, pop, RENK, SP } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "over 60"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/45", kirp: [80, 140, 1040, 860] },
        { gorsel: "tam/46", kirp: [80, 190, 1040, 910] },
        { gorsel: "tam/47", kirp: [60, 210, 960, 885] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="SOME VIEWERS OVER 60" renk={RENK.mercan} boyut={30} />
      </div>
    </>
  );
};

export default S44;
