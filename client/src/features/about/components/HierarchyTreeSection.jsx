import SectionHeading from '../../../components/common/SectionHeading';
import { getImageUrl } from '../../../services/mediaService';

/**
 * Interactive Organisational Hierarchy Tree built from reportsTo relationships.
 */
export default function HierarchyTreeSection({ tree, onSelectMember }) {
  const handleKeyTrigger = (event, member) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectMember?.(member);
    }
  };

  return (
    <section
      id="hierarchy"
      className="bg-sand-ivory dark:bg-surface-dark-elevated py-section border-y border-outline dark:border-outline-dark transition-colors duration-state-change"
    >
      <div id="members" className="max-w-7xl mx-auto px-page-margin">
        <SectionHeading
          align="center"
          eyebrow="Governance & Leadership"
          title="Association Members Hierarchy"
          subtitle="Organisational structure guiding Puri District Wushu Association from executive leadership to coaching and technical committees. Click any member to view full profile details."
          className="mb-gutter-xl"
        />

        <div className="flex flex-col items-center">
          {tree.roots.map((root) => (
            <article
              key={root.id}
              tabIndex={0}
              role="button"
              aria-haspopup="dialog"
              onClick={() => onSelectMember?.(root)}
              onKeyDown={(e) => handleKeyTrigger(e, root)}
              className="text-center bg-deep-dark-teal dark:bg-surface-dark text-on-deep-dark-teal rounded-xl p-gutter-lg shadow-md border-2 border-temple-gold w-72 flex flex-col items-center gap-gutter-sm cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-state-change focus:outline-none focus:ring-2 focus:ring-temple-gold"
            >
              <img
                src={getImageUrl(root.memberPhotograph)}
                alt={`${root.roleTitle || root.designation} portrait`}
                className="cine-portrait w-20 h-20 rounded-full object-cover border-2 border-temple-gold"
              />
              <div>
                <span className="inline-block px-gutter-sm py-0.5 rounded-full bg-temple-gold text-on-temple-gold font-label text-label-md uppercase mb-1">
                  {root.roleTitle || root.designation}
                </span>
                <h3 className="font-headline text-title-lg text-on-deep-dark-teal">
                  {root.memberDisplayName}
                </h3>
                <p className="font-body text-body-sm text-on-dark-muted">{root.subtitle}</p>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-temple-gold pt-1">
                <span>View Info</span>
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  open_in_new
                </span>
              </span>
            </article>
          ))}

          {tree.levelTwo.length > 0 ? (
            <>
              <div className="w-0.5 h-8 bg-ocean-teal hidden md:block" />
              <div className="w-full max-w-4xl h-0.5 bg-ocean-teal hidden md:block" />

              <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg pt-6">
                {tree.levelTwo.map((member) => (
                  <div key={member.id} className="flex flex-col items-center">
                    <div className="w-0.5 h-6 bg-ocean-teal hidden md:block -mt-6" />
                    <article
                      tabIndex={0}
                      role="button"
                      aria-haspopup="dialog"
                      onClick={() => onSelectMember?.(member)}
                      onKeyDown={(e) => handleKeyTrigger(e, member)}
                      className="text-center bg-surface dark:bg-surface-dark rounded-xl p-gutter-lg shadow-sm border border-outline dark:border-outline-dark w-full flex flex-col items-center gap-gutter-sm cursor-pointer hover:border-temple-gold hover:shadow-md hover:-translate-y-0.5 transition-all duration-state-change focus:outline-none focus:ring-2 focus:ring-temple-gold h-full"
                    >
                      <img
                        src={getImageUrl(member.memberPhotograph)}
                        alt={`${member.roleTitle || member.designation} portrait`}
                        className="cine-portrait w-16 h-16 rounded-full object-cover border-2 border-ocean-teal"
                      />
                      <div>
                        <span className="inline-block px-gutter-sm py-0.5 rounded-full bg-teal-tint text-ocean-teal font-label text-label-md uppercase mb-1">
                          {member.roleTitle || member.designation}
                        </span>
                        <h4 className="font-headline text-title-md text-on-surface dark:text-on-dark">
                          {member.memberDisplayName}
                        </h4>
                        <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
                          {member.subtitle}
                        </p>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </>
          ) : null}

          {tree.levelThree.length > 0 ? (
            <>
              <div className="w-0.5 h-8 bg-ocean-teal hidden md:block" />
              <div className="w-full max-w-5xl h-0.5 bg-ocean-teal hidden md:block" />

              <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md pt-6">
                {tree.levelThree.map((member) => (
                  <article
                    key={member.id}
                    tabIndex={0}
                    role="button"
                    aria-haspopup="dialog"
                    onClick={() => onSelectMember?.(member)}
                    onKeyDown={(e) => handleKeyTrigger(e, member)}
                    className="text-left bg-surface dark:bg-surface-dark rounded-xl p-gutter-md shadow-sm border border-outline dark:border-outline-dark flex items-center gap-gutter-md cursor-pointer hover:border-temple-gold hover:shadow-md hover:-translate-y-0.5 transition-all duration-state-change focus:outline-none focus:ring-2 focus:ring-temple-gold"
                  >
                    <img
                      src={getImageUrl(member.memberPhotograph)}
                      alt={`${member.roleTitle || member.designation} portrait`}
                      className="cine-portrait w-14 h-14 rounded-full object-cover shrink-0 border border-outline dark:border-outline-dark"
                    />
                    <div className="min-w-0">
                      <span className="font-label text-label-md text-ocean-teal dark:text-temple-gold uppercase block truncate">
                        {member.roleTitle || member.designation}
                      </span>
                      <h5 className="font-headline text-title-md text-on-surface dark:text-on-dark truncate">
                        {member.memberDisplayName}
                      </h5>
                      <span className="font-mono text-mono-sm text-on-surface-variant dark:text-on-dark-muted block truncate">
                        Reports to: {member.reportsToLabel}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
