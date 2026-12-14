export const enSectionMenuNames = {
  '/proxy-vpn': 'Proxy / VPN',
  '/antidetect': 'Antidetect',
  '/account-shop': 'Account Shop',
  '/ai': 'AI tools',
  '/foreign-cards': 'Virtual Cards',
  '/crypto-exchange': 'Buy/Sell Crypto',
  '/sms-activators': 'SMS Activators',
  '/vps': 'VDS/VPS Servers',
  '/social-boost': 'Social Boost',
  '/steam-topup': 'Steam Top-up',
  '/guides': 'Useful Guides',
};

export const buildBreadcrumbs = (route, heading, origin, sectionNames, homeLabel, prefix) => {
  const section = '/' + route.split('/')[1];
  const name = sectionNames[section];
  if (!name || (route !== section && !heading)) return null;
  const entries = [[homeLabel, ''], [name, section]];
  if (route !== section) entries.push([heading.replace(/[\u2013\u2014]/g, '-'), route]);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: entries.map(([name, path], index) => ({
      '@type': 'ListItem', position: index + 1, name, item: origin + prefix + path,
    })),
  };
};

export const getEnBreadcrumbs = (route, heading, origin) =>
  buildBreadcrumbs(route, heading, origin, enSectionMenuNames, 'Home', '/en');
