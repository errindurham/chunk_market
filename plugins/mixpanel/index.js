import mixpanel from 'mixpanel-browser';

mixpanel.init('e191391b684718bddc259965b64c2ed0', {
  debug: true,
  track_pageview: true,
  persistence: 'cookie',
  ignore_dnt: true,
  cookie_domain: '.churnkey.co',
});

export default ({ app: { router } }, inject) => {
  // router.afterEach((to) => {
  //   mixpanel.track('Page Viewed', { page: to.path });
  // });

  inject('mixpanel', mixpanel);
};

export function trackEvent(event, properties = {}) {
  mixpanel.track(event, properties);
}
