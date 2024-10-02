export default () => {
  window.reb2b = window.reb2b || [];
  if (!window.reb2b.invoked) {
    window.reb2b.invoked = true;
    window.reb2b.methods = ['identify', 'collect'];
    window.reb2b.factory = function(method) {
      return function() {
        var args = Array.prototype.slice.call(arguments);
        args.unshift(method);
        window.reb2b.push(args);
        return window.reb2b;
      };
    };
    for (var i = 0; i < window.reb2b.methods.length; i++) {
      var key = window.reb2b.methods[i];
      window.reb2b[key] = window.reb2b.factory(key);
    }
    window.reb2b.load = function(key) {
      var script = document.createElement('script');
      script.type = 'text/javascript';
      script.async = true;
      script.src = 'https://s3-us-west-2.amazonaws.com/b2bjsstore/b/' + key + '/reb2b.js.gz';
      var first = document.getElementsByTagName('script')[0];
      first.parentNode.insertBefore(script, first);
    };
    window.reb2b.SNIPPET_VERSION = '1.0.1';
    window.reb2b.load('5DNXY8HPPVO0');
  }
};
