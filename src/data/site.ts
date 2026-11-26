// ─────────────────────────────────────────────────────────────
// Project-wide information. Lines marked TODO need your input.
// ─────────────────────────────────────────────────────────────

export const site = {
  acronym: 'CREAF-ICS',
  title:
    'Cyber-Resilience Enhancing Authentication and Forensics for Industrial Control Systems',
  tagline:
    'A self-upgrading defense-in-depth framework that authenticates ICS communication and traces attacks to their origins.',

  // Shown as chips in the home-page banner. Remove any you don't want.
  highlights: [
    { icon: 'building', text: 'TODO: Host institution, City, Country' },
    { icon: 'calendar', text: 'TODO: Start date – End date' },
  ],

  funding: {
    agency: 'TODO: Funding agency',
    programme: 'TODO: Programme / call name',
    grantNo: 'TODO: Grant number',
    // Most funders require a specific acknowledgement sentence. Paste it here.
    acknowledgement:
      'TODO: This project is funded by <agency> under grant agreement No. <number>. Views and opinions expressed are those of the author(s) only and do not necessarily reflect those of the funding agency.',
  },

  contacts: [
    { name: 'TODO: PI name', email: 'TODO@example.org' },
  ],

  // Optional link to the project's GitHub organization / code repositories.
  github: '', // e.g. 'https://github.com/creaf-ics'
};

export const about = [
  'Industrial Control Systems (ICSs), integral to modern critical infrastructures, are increasingly exposed to cyber threats. CREAF-ICS proposes a defense-in-depth framework that authenticates communication and enables attack forensics for ICSs.',
  'By reinforcing pre-incident authentication with during-incident forensic results, CREAF-ICS delivers a self-upgrading defense-in-depth framework, enhancing ICS cyber-resilience while ensuring seamless integration with existing ICS infrastructures.',
];
