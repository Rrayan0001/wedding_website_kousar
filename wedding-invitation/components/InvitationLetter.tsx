import { wedding } from "@/lib/wedding";
import NameWithCapitalA from "@/components/NameWithCapitalA";

export default function InvitationLetter() {
  return (
    <section className="wedding-section" id="invitation-letter">
      <div className="section-header">
        <span className="section-subtitle">Bismillah</span>
        <div className="section-title-wipe">
          <h2 className="section-title gold-foil">The Invitation</h2>
        </div>
        <div className="section-divider-wrap">
          <svg viewBox="0 0 200 24" width="100%" height="100%" aria-hidden="true">
            <path className="sec-div-line" d="M100,12 L15,12" stroke="url(#goldMetallicGrad)" strokeWidth="1.5" strokeLinecap="round" />
            <path className="sec-div-line" d="M100,12 L185,12" stroke="url(#goldMetallicGrad)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <svg className="divider-center-sparkle" viewBox="0 0 24 24" fill="#c9a15b" aria-hidden="true"><use href="#sparkle-star" /></svg>
        </div>
      </div>

      <article className="invitation-letter-card">
        <p className="letter-bismillah">{wedding.bismillahTranslation}</p>

        <p className="letter-host">{wedding.hosts.names}</p>
        <p className="letter-host-detail">{wedding.hosts.detail}</p>

        <div className="letter-request">
          {wedding.invitationRequest.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <div className="letter-couple-block">
          <h3 className="letter-name gold-foil">
            {wedding.bride.fullName}
            <span className="letter-degree">{wedding.bride.degree}</span>
          </h3>
          <p className="letter-lineage">{wedding.bride.paternalGrand}</p>
          <p className="letter-lineage">{wedding.bride.maternalGrand}</p>
        </div>

        <p className="letter-with">{wedding.withLabel}</p>

        <div className="letter-couple-block">
          <h3 className="letter-name gold-foil">
            <NameWithCapitalA name={wedding.groom.fullName} />
            <span className="letter-degree">{wedding.groom.degree}</span>
          </h3>
          <p className="letter-lineage">{wedding.groom.father}</p>
          <p className="letter-lineage">{wedding.groom.fatherBusiness}</p>
          <p className="letter-lineage">{wedding.groom.paternalGrand}</p>
          <p className="letter-lineage">{wedding.groom.maternalGrand}</p>
        </div>

        <p className="letter-inshaallah">{wedding.inShaAllah}</p>
      </article>
    </section>
  );
}
