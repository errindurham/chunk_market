import Vue from 'vue';
import { library, config } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon, FontAwesomeLayers, FontAwesomeLayersText } from '@fortawesome/vue-fontawesome';
import {
  faArrowLeft,
  faArrowRight,
  faCircle,
  faShapes,
  faCode,
  faArrowDown,
  faEnvelope,
  faLightbulb,
  faCheck,
  faChevronDown,
  faCheckCircle,
  faMinus,
} from '@fortawesome/free-solid-svg-icons';
import {
  faStripe,
  faFacebook,
  faInstagram,
  faTwitter,
  faLinkedinIn,
  faAngellist,
  faGithub,
} from '@fortawesome/free-brands-svg-icons';

// This is important, we are going to let Nuxt.js worry about the CSS
config.autoAddCss = false;

// You can add your icons directly in this plugin. See other examples for how you
// can add other styles or just individual icons.
library.add(
  faArrowLeft,
  faArrowRight,
  faEnvelope,
  faStripe,
  faCircle,
  faShapes,
  faCode,
  faArrowDown,
  faFacebook,
  faInstagram,
  faTwitter,
  faLinkedinIn,
  faAngellist,
  faGithub,
  faLightbulb,
  faCheck,
  faChevronDown,
  faCheckCircle,
  faMinus
);

// Register the component globally

Vue.component('font-awesome-icon', FontAwesomeIcon);
Vue.component('font-awesome-layers', FontAwesomeLayers);
Vue.component('font-awesome-layers-text', FontAwesomeLayersText);
