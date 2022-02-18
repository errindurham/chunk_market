/* eslint-disable no-undef */
(function() {
  window.SavvyCal =
    window.SavvyCal ||
    function() {
      (SavvyCal.q = SavvyCal.q || []).push(arguments);
    };
  // manually add the script to the DOM
  const script = document.createElement('script');
  script.src = 'https://embed.savvycal.com/v1/embed.js';
  document.head.appendChild(script);

  SavvyCal('init');
})();
