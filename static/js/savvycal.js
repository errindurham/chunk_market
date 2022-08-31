/* eslint-disable no-undef */
(function() {
  console.log('SavvyCal loading');
  window.SavvyCal =
    window.SavvyCal ||
    function() {
      (SavvyCal.q = SavvyCal.q || []).push(arguments);
    };
  // manually add the script to the DOM
  const script = document.createElement('script');
  script.async = true;
  script.defer = true;
  script.src = 'https://embed.savvycal.com/v1/embed.js';
  document.body.appendChild(script);
  window.setTimeout(() => {
    SavvyCal('init');
  }, 5000);
})();
