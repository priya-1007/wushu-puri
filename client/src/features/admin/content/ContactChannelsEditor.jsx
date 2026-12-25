/**
 * List editors for Contact Address & Channels: phone/email channels and social links.
 * Reused automatically by Contact Us and the global Footer.
 */
export default function ContactChannelsEditor({ content, setContent }) {
  const channels = Array.isArray(content.phoneAndEmailList) ? content.phoneAndEmailList : [];
  const socials = Array.isArray(content.socialMediaLinks) ? content.socialMediaLinks : [];

  const updateChannel = (index, patch) => {
    const next = channels.map((item, idx) => (idx === index ? { ...item, ...patch } : item));
    setContent((prev) => ({ ...prev, phoneAndEmailList: next }));
  };

  const addChannel = () => {
    const next = [
      ...channels,
      {
        id: `contact-${Date.now()}`,
        contactLabel: 'Phone Number',
        phoneNumber: '',
        emailAddress: null,
        preferredContactMethod: 'Phone Call',
        displayOrder: channels.length + 1,
        showContact: true,
      },
    ];
    setContent((prev) => ({ ...prev, phoneAndEmailList: next }));
  };

  const removeChannel = (index) => {
    const next = channels
      .filter((_, idx) => idx !== index)
      .map((item, idx) => ({ ...item, displayOrder: idx + 1 }));
    setContent((prev) => ({ ...prev, phoneAndEmailList: next }));
  };

  const updateSocial = (index, patch) => {
    const next = socials.map((item, idx) => (idx === index ? { ...item, ...patch } : item));
    setContent((prev) => ({ ...prev, socialMediaLinks: next }));
  };

  const addSocial = () => {
    const next = [
      ...socials,
      {
        id: `social-${Date.now()}`,
        platform: 'Instagram',
        profileDisplayLabel: 'Follow us on Instagram',
        profileUrl: 'https://',
        displayOrder: socials.length + 1,
        showLink: true,
      },
    ];
    setContent((prev) => ({ ...prev, socialMediaLinks: next }));
  };

  const removeSocial = (index) => {
    const next = socials
      .filter((_, idx) => idx !== index)
      .map((item, idx) => ({ ...item, displayOrder: idx + 1 }));
    setContent((prev) => ({ ...prev, socialMediaLinks: next }));
  };

  return (
    <div className="space-y-6 pt-4 border-t border-outline dark:border-outline-dark">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-label text-sm font-medium">Phone &amp; Email Channels</p>
            <p className="text-xs text-on-surface-variant dark:text-on-dark-muted">
              Shown on Contact Us and in the global Footer.
            </p>
          </div>
          <button
            type="button"
            onClick={addChannel}
            className="px-3 py-1.5 rounded-lg bg-ocean-teal text-white text-xs font-label font-medium hover:opacity-90"
          >
            + Add Channel
          </button>
        </div>

        <div className="space-y-3">
          {channels.map((item, idx) => {
            const isEmail = Boolean(item.emailAddress) && !item.phoneNumber;
            const channelValue = isEmail ? item.emailAddress || '' : item.phoneNumber || '';
            return (
              <div
                key={item.id || idx}
                className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/30 dark:bg-surface-dark p-3 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
              >
                <label className="md:col-span-3 flex flex-col gap-1 text-xs">
                  <span className="font-label font-medium">Label *</span>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    value={item.contactLabel || ''}
                    onChange={(e) => updateChannel(idx, { contactLabel: e.target.value })}
                    placeholder="Phone Number / Email"
                    className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-2.5 py-1.5 text-sm"
                  />
                </label>

                <label className="md:col-span-2 flex flex-col gap-1 text-xs">
                  <span className="font-label font-medium">Type</span>
                  <select
                    value={isEmail ? 'email' : 'phone'}
                    onChange={(e) => {
                      if (e.target.value === 'email') {
                        updateChannel(idx, {
                          phoneNumber: null,
                          emailAddress: channelValue,
                          preferredContactMethod: 'Email',
                        });
                      } else {
                        updateChannel(idx, {
                          phoneNumber: channelValue,
                          emailAddress: null,
                          preferredContactMethod: 'Phone Call',
                        });
                      }
                    }}
                    className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-2.5 py-1.5 text-sm"
                  >
                    <option value="phone">Phone</option>
                    <option value="email">Email</option>
                  </select>
                </label>

                <label className="md:col-span-4 flex flex-col gap-1 text-xs">
                  <span className="font-label font-medium">
                    {isEmail ? 'Email Address *' : 'Phone Number *'}
                  </span>
                  <input
                    type={isEmail ? 'email' : 'text'}
                    required
                    maxLength={isEmail ? 150 : 40}
                    value={channelValue}
                    onChange={(e) =>
                      updateChannel(
                        idx,
                        isEmail
                          ? { emailAddress: e.target.value, phoneNumber: null }
                          : { phoneNumber: e.target.value, emailAddress: null },
                      )
                    }
                    placeholder={isEmail ? 'office@example.org' : '+91-9876543210'}
                    className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-2.5 py-1.5 text-sm"
                  />
                </label>

                <div className="md:col-span-3 flex items-center justify-between gap-2 pb-1">
                  <label className="flex items-center gap-1.5 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.showContact !== false}
                      onChange={(e) => updateChannel(idx, { showContact: e.target.checked })}
                      className="h-4 w-4 accent-ocean-teal"
                    />
                    <span>Show on site</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => removeChannel(idx)}
                    className="text-xs text-heritage-red hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-outline dark:border-outline-dark">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-label text-sm font-medium">Official Social Links</p>
            <p className="text-xs text-on-surface-variant dark:text-on-dark-muted">
              Every link must start with https://.
            </p>
          </div>
          <button
            type="button"
            onClick={addSocial}
            className="px-3 py-1.5 rounded-lg bg-ocean-teal text-white text-xs font-label font-medium hover:opacity-90"
          >
            + Add Social Link
          </button>
        </div>

        <datalist id="social-platform-presets">
          <option value="Instagram" />
          <option value="Facebook" />
          <option value="YouTube" />
          <option value="X" />
          <option value="LinkedIn" />
        </datalist>

        <div className="space-y-3">
          {socials.map((item, idx) => (
            <div
              key={item.id || idx}
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/30 dark:bg-surface-dark p-3 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
            >
              <label className="md:col-span-3 flex flex-col gap-1 text-xs">
                <span className="font-label font-medium">Platform *</span>
                <input
                  type="text"
                  list="social-platform-presets"
                  required
                  maxLength={40}
                  value={item.platform || ''}
                  onChange={(e) => updateSocial(idx, { platform: e.target.value })}
                  placeholder="Instagram"
                  className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-2.5 py-1.5 text-sm"
                />
              </label>

              <label className="md:col-span-6 flex flex-col gap-1 text-xs">
                <span className="font-label font-medium">Link (https://) *</span>
                <input
                  type="url"
                  required
                  maxLength={300}
                  value={item.profileUrl || ''}
                  onChange={(e) => updateSocial(idx, { profileUrl: e.target.value })}
                  placeholder="https://www.instagram.com/yourhandle"
                  className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-2.5 py-1.5 text-sm"
                />
              </label>

              <div className="md:col-span-3 flex items-center justify-between gap-2 pb-1">
                <label className="flex items-center gap-1.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.showLink !== false}
                    onChange={(e) => updateSocial(idx, { showLink: e.target.checked })}
                    className="h-4 w-4 accent-ocean-teal"
                  />
                  <span>Show on site</span>
                </label>
                <button
                  type="button"
                  onClick={() => removeSocial(idx)}
                  className="text-xs text-heritage-red hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
