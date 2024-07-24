import mixpanel from 'mixpanel-browser';

mixpanel.init('e191391b684718bddc259965b64c2ed0', {
  debug: true,
  track_pageview: true,
  persistence: 'localStorage',
  ignore_dnt: true,
});

export default ({ app: { router } }, inject) => {
  // router.afterEach((to) => {
  //   mixpanel.track('Page Viewed', { page: to.path });
  // });

  inject('mixpanel', mixpanel);
};
