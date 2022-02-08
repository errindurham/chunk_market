<template>
  <div class="py-12">
    <section class="container max-w-screen-lg">
      <div class="prose">
        <section>
          <h1 class="legal">EU Data Protection</h1>
          <p>Last updated: February 3rd, 2022</p>
          <p>Effective: February 3rd, 2022</p>
          <h2 class="legal" id="information-collected">Information Collected</h2>
          <p>What data does Churnkey collect about our users?</p>
          <ul>
            <li>A username of the user’s choice</li>
            <li>Email address</li>
            <li>IP addresses where using Churnkey</li>
            <li>Primary use of Churnkey, if provided</li>
            <li>Churnkey usage statistics (e.g. user content created)</li>
          </ul>
          <p>
            The following additional information may be collected by third parties, but is not stored directly by
            Churnkey:
          </p>
          <ul>
            <li>Credit card information</li>
          </ul>
          <h2 class="legal" id="information-use">Information Use</h2>
          <p>
            This data is primarily used for contacting our users, ascertaining their location to ensure compliance with
            local laws and regulations, and providing essential functionality.
          </p>
          <ul>
            <li>
              When we ask for information, we do so at the time that it’s required. We do not ask for, store or collect
              information that we do not need.
            </li>
          </ul>
          <h2 class="legal" id="third-party-service-access">Third Party Service Access</h2>
          <p>The following is a list of third party services that may access your data at various times:</p>
          <ul>
            <li>Google Analytics</li>
            <li>Amazon AWS</li>
            <li>Stripe</li>
            <li>FullStory</li>
            <li>Google Fonts</li>
            <li>Intercom</li>
            <li>Hubspot</li>
          </ul>
          <h2 class="legal" id="data-storage-and-security">Data Storage and Security</h2>
          <p>
            Your data is securely stored in industry-leading data centers. These include servers protected by PGP
            encryption protocols, SSL certificates, and password and API keys that are regularly cycled.
          </p>
          <p>In addition to this, the following precautions have been made:</p>
          <ul>
            <li>Database access is strictly limited to those requiring it</li>
            <li>Server access is strictly limited to those requiring it</li>
          </ul>
          <p>
            Administrator roles are designed such that those performing routine administrative tasks do not gain access
            to data that is not relevant to their role
          </p>
          <h2 class="legal" id="handling-a-potential-data-breach">Handling a Potential Data Breach</h2>
          <p>In the unlikely case of a data breach, the following steps will be followed:</p>
          <ul>
            <li>Site, server and database access will temporarily be disabled</li>
            <li>All of our passwords and security certificates will be changed</li>
            <li>Our users will be emailed and notified of the breach</li>
            <li>An internal investigation will be started to ascertain as much as we can about the breach</li>
            <li>The Churnkey site, server and databases will be re-enabled once they’ve been proven to be secure</li>
            <li>Changes will be made, and documented, to prevent a similar breach in the future</li>
            <li>
              A follow up an email will be sent to all of our users, detailing what we learned from the investigation,
              along with the steps to prevent future breaches
            </li>
          </ul>
          <h2 class="legal" id="how-can-i-delete-my-data">How can I delete my data?</h2>
          <p>
            Please contact us at
            <a href="mailto:support@churnkey.co">support@churnkey.co</a> to request your account, and its associated
            data, to be deleted from the Churnkey, and associated, servers.
          </p>
          <h2 class="legal" id="how-can-i-export-my-data">How can I export my data?</h2>
          <p>
            Please contact us at
            <a href="mailto:support@churnkey.co">support@churnkey.co</a> to request your account, and its associated
            data, to be exported from Churnkey.
          </p>
          <h2 class="legal" id="who-is-the-data-protection-officer">Who is the Data Protection Officer?</h2>
          <p>
            Data Protection Officer:
            <br />Nick Fogle
            <br />
            <a href="mailto:nick@churnkey.co">nick@churnkey.co</a>
          </p>
        </section>
      </div>
    </section>
  </div>
</template>

<script>
const meta = {
  title: `Churnkey | GDPR`,
  description: 'GDPR information for the Churnkey software application.',
  image: 'https://churnkey.co/img/og-image.jpg',
};

export default {
  name: 'GDPR',
  head() {
    return {
      title: meta.title,
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: meta.description,
        },
        // Open Graph
        { hid: 'og:image', property: 'og:image', content: meta.image },
        { hid: 'og:title', property: 'og:title', content: meta.title },

        {
          hid: 'og:description',
          property: 'og:description',
          content: meta.description,
        },
        // Twitter Card
        { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
        { hid: 'twitter:title', name: 'twitter:title', content: meta.title },
        { hid: 'twitter:description', name: 'twitter:description', content: meta.description },
        { hid: 'twitter:image', name: 'twitter:image', content: meta.image },
      ],
    };
  },
};
</script>
