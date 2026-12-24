import { useEffect, useState } from 'react';
import { fetchPlatformSettings, updatePlatformSettings } from '../../../services/adminCmsService';
import { invalidatePublicDomains } from '../../../services/publicApiStore';

/**
 * Platform-Admin-only Website Settings (theme, fonts, layout, section toggles, optional form switches).
 */
export default function PlatformSettingsPage({ onNotify }) {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    let active = true;
    fetchPlatformSettings()
      .then((res) => {
        if (active) setSettings(res.settings || {});
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load website settings.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">Loading settings...</p>
    );
  }

  const updateGroup = (group, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [group]: { ...(prev?.[group] || {}), [key]: value },
    }));
  };

  const toggleHomepageSection = (index, key, value) => {
    setSettings((prev) => {
      const sections = [...(prev?.homepageSections || [])];
      if (!sections[index]) return prev;
      sections[index] = { ...sections[index], [key]: value };
      return { ...prev, homepageSections: sections };
    });
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setError('');
    setStatusMessage('');
    setSaving(true);
    try {
      const res = await updatePlatformSettings(settings);
      setSettings(res.settings || settings);
      invalidatePublicDomains(['home', 'site-chrome']);
      setStatusMessage('Platform website settings saved.');
      onNotify?.('success', 'Website settings updated successfully.');
    } catch (err) {
      const msg = err.message || 'Could not save website settings.';
      setError(msg);
      onNotify?.('error', msg);
    } finally {
      setSaving(false);
    }
  };

  const theme = settings?.themeColors || {};
  const typography = settings?.typography || {};
  const contactOptions = settings?.contactOptions || {};
  const formSettings = settings?.formSettings || {};

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-headline text-2xl font-bold">Website Settings</h1>
        <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">
          Platform Admin identity controls: theme tokens, typography, homepage arrangement, and
          optional form toggles.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <section className="rounded-xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-5 space-y-4">
          <h2 className="font-headline text-base font-semibold">Theme Colours & Typography</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
            {[
              ['oceanTeal', 'Ocean Teal'],
              ['templeGold', 'Temple Gold'],
              ['heritageRed', 'Heritage Red'],
              ['sandIvory', 'Sand Ivory'],
              ['charcoal', 'Charcoal'],
            ].map(([key, label]) => (
              <label key={key} className="flex flex-col gap-1">
                <span>{label}</span>
                <input
                  type="text"
                  value={theme[key] || ''}
                  onChange={(e) => updateGroup('themeColors', key, e.target.value)}
                  className="rounded border border-outline dark:border-outline-dark px-2 py-1 font-mono bg-sand-ivory/40 dark:bg-surface-dark"
                />
              </label>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <label className="flex flex-col gap-1">
              <span className="font-label">Heading Font</span>
              <input
                type="text"
                value={typography.headingFont || ''}
                onChange={(e) => updateGroup('typography', 'headingFont', e.target.value)}
                className="rounded-lg border border-outline dark:border-outline-dark px-3 py-2 bg-sand-ivory/40 dark:bg-surface-dark"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label">Body Font</span>
              <input
                type="text"
                value={typography.bodyFont || ''}
                onChange={(e) => updateGroup('typography', 'bodyFont', e.target.value)}
                className="rounded-lg border border-outline dark:border-outline-dark px-3 py-2 bg-sand-ivory/40 dark:bg-surface-dark"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label">Layout Mode</span>
              <select
                value={settings?.layoutMode || 'standard'}
                onChange={(e) => setSettings((prev) => ({ ...prev, layoutMode: e.target.value }))}
                className="rounded-lg border border-outline dark:border-outline-dark px-3 py-2 bg-sand-ivory/40 dark:bg-surface-dark"
              >
                <option value="standard">Standard Spacing</option>
                <option value="compact">Compact Spacing</option>
              </select>
            </label>
          </div>
        </section>

        <section className="rounded-xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-5 space-y-3">
          <h2 className="font-headline text-base font-semibold">
            Homepage Sections Visibility & Limits
          </h2>
          <div className="space-y-2 text-sm">
            {(settings?.homepageSections || []).map((section, idx) => (
              <div
                key={section.sectionKey}
                className="flex flex-wrap items-center justify-between gap-3 py-1.5 border-b border-outline/50 dark:border-outline-dark/50 last:border-0"
              >
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(section.isVisible)}
                    onChange={(e) => toggleHomepageSection(idx, 'isVisible', e.target.checked)}
                    className="h-4 w-4 accent-ocean-teal"
                  />
                  <span>{section.label}</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-mono">
                  <span>Max cards:</span>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={section.previewLimit ?? 3}
                    onChange={(e) =>
                      toggleHomepageSection(idx, 'previewLimit', Number(e.target.value) || 3)
                    }
                    className="w-16 rounded border border-outline dark:border-outline-dark px-2 py-1 bg-transparent"
                  />
                </label>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <h2 className="font-headline text-base font-semibold">Contact Channels & Map</h2>
            {[
              ['showPhoneChannel', 'Show Phone Numbers'],
              ['showEmailChannel', 'Show Email Addresses'],
              ['showSocialLinks', 'Show Social Links'],
              ['showMapEmbed', 'Show Location Map Embed'],
            ].map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(contactOptions[key])}
                  onChange={(e) => updateGroup('contactOptions', key, e.target.checked)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <div className="space-y-2">
            <h2 className="font-headline text-base font-semibold">Visitor Form Switches</h2>
            {[
              ['contactFormEnabled', 'Enable Contact Enquiry Form'],
              ['showPhoneFieldInContact', 'Ask Phone in Enquiry Form'],
              ['showPreferredContactMethod', 'Ask Preferred Contact Method'],
              ['faqFormEnabled', 'Enable FAQ Ask-a-Question Form'],
              ['showNameFieldInFaq', 'Ask Visitor Name in FAQ Form'],
              ['showEmailFieldInFaq', 'Ask Visitor Email in FAQ Form'],
            ].map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(formSettings[key])}
                  onChange={(e) => updateGroup('formSettings', key, e.target.checked)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </section>

        {error && (
          <p role="alert" className="text-sm text-heritage-red">
            {error}
          </p>
        )}
        {statusMessage && (
          <p role="status" className="text-sm text-ocean-teal dark:text-temple-gold">
            {statusMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-lg bg-ocean-teal text-white text-sm font-label font-semibold disabled:opacity-60"
        >
          {saving ? 'Saving Settings...' : 'Save Website Settings'}
        </button>
      </form>
    </div>
  );
}
