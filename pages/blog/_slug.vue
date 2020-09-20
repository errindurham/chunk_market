<template>
  <div class="has-large-padding-top root">
    <section class="section has-no-padding-bottom">
      <div class="container narrowish-container">
        <h1 class="is-size-1 has-text-centered title has-text-weight-bold has-letter-spacing-1">
          {{ page.title || 'title' }}
        </h1>
        <p
          v-if="page.description"
          class="description is-size-4 has-text-brown has-text-weight-semibold has-text-centered has-margins-centered has-margin-top"
        >
          {{ page.description }}
        </p>
        <p
          v-if="page.author"
          class="author is-size-4 has-text-brown has-text-weight-semibold has-text-centered has-margins-centered has-margin-top"
        >
          <span class="is-size-5"><b>{{ page.author }}</b></span>
          <span class="is-size-5"> on {{ page.formattedDate }} </span>
        </p>
      </div>
    </section>
    <section class="section has-no-padding-top">
      <div class="container">
        <div class="document-container" style="max-width: 900px;">
          <nuxt-content :document="page" />
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container narrowish-container">
        <div
          class="has-background-sand has-text-weight-semibold has-border-radius-8 has-large-padding-horizontal has-large-padding-vertical"
        >
          <p class="is-size-3 is-size-4-mobile has-margin-top has-text-brown has-letter-spacing-1 has-line-height-135">
            <span class="has-text-black">Build a bigger SaaS business with ChurnKey.</span>
            Get on the wait list for early access. Launching with Stripe support soon.
          </p>
          <div class="has-large-margin-vertical">
            <waitlist-sign-up />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import WaitlistSignUp from '@/components/UI/WaitlistSignUp.vue';
import { timeFormat } from 'd3';
const formatDate = timeFormat("%B %d, %Y");

export default {
  components: {
    WaitlistSignUp,
  },
  async asyncData({ $content, params, error }) {
    const slug = params.slug || 'index';
    const page = await $content('blog', slug)
      .fetch()
      .catch((err) => {
        console.log(err);
        // error({ statusCode: 404, message: 'Page not found' })
      });
    console.log({ page });
    page.formattedDate = formatDate(new Date(page.date))
    return {
      page,
    };
  },
  head() {
    const imageSrc = `https://churnkey.co${this.page.seoImage || this.page.featureImage}`;
    return {
      title: this.page.title,
      meta: [
        { hid: 'description', name: 'description', content: this.page.description },
        { hid: 'author', property: 'author', content: this.page.author },
        // Open Graph
        { hid: 'og:title', property: 'og:title', content: this.page.seoTitle || this.page.title },
        { hid: 'og:image', property: 'og:image', content: imageSrc },
        { hid: 'og:type', property: 'og:type', content: 'article' },
        { hid: 'og:url', property: 'og:url', content: `https://churnkey.co/blog/${this.page.slug}/` },
        {
          hid: 'og:description',
          property: 'og:description',
          content: this.page.seoDescription || this.page.description,
        },
        // Twitter Card
        { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
        { hid: 'twitter:title', name: 'twitter:title', content: this.page.seoTitle || this.page.title },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: this.page.seoDescription || this.page.description,
        },
        { hid: 'twitter:image', name: 'twitter:image', content: imageSrc }
      ],
    };
  },
};
</script>

<style lang="scss" scoped>
a .icon.icon-link {
  display: none;
}

.title {
  font-size: 2.5rem;
  line-height: 3.5rem;
  margin-bottom: 1.0rem;
}

.description {
  margin-top: 1.00em;
  margin-bottom: 0.25em;
  max-width: 60ch;
}

.author {
  color: #4a4a4a;
}
</style>

<style lang="scss">
.document-container {
  line-height: 1.8;

  max-width: 80ch;
  min-height: 100vh;
  overflow-x: hidden;
  margin: 0 auto;
  padding: 1rem 1.25rem 2rem;

  color: hsl(0, 5%, 10%);
  /* background-color: hsl(210, 20%, 98%); */

  text-rendering: optimizeLegibility;

  img {
    margin-top: 1rem;
  }

  /* Justify and hyphenate all paragraphs */
  p {
    /* text-align: justify; */
    hyphens: auto;
    -webkit-hyphens: auto;
    -moz-hyphens: auto;
    margin-top: 1rem !important;
  }

  a {
    font-weight: 600;
  }

  blockquote {
    > p:first-of-type {
      margin-top: 0em !important;
    }
    font-size: 1.05em;
    margin-top: 1.5em;
    margin-bottom: 1.5em;
    line-height: 2em;
    padding-left: 1em;
    padding-right: 1em;
    padding-bottom: 0.5em;
    padding-top: 0.5em;
    border-left: 5px solid #f7b200;
    background-color: #e7a5ba17;
    box-shadow: 2px 2px 6px 0 rgba(0, 0, 0, 0.05);
    border-radius: 4px;
  }

  // /* Make images easier to work with */
  // img {
  //   max-width: 100%;
  //   display: block;
  // }

  /* Styles for inline code or code snippets */
  code,
  pre,
  kbd {
    font-family: Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
    font-size: 85%;
  }
  pre {
    padding: 1rem 1.4rem;
    max-width: 100%;
    overflow: auto;
    border-radius: 4px;
    background: hsl(210, 28%, 93%);
  }
  pre code {
    font-size: 95%;
    position: relative;
  }
  kbd {
    background: hsl(210, 5%, 100%);
    border: 1px solid hsl(210, 5%, 70%);
    border-radius: 2px;
    padding: 2px 4px;
    font-size: 75%;
  }

  /* Make table 100% width, add borders between rows */
  table {
    border-collapse: collapse;
    border-spacing: 0;
    width: 100%;
    max-width: 100%;
  }
  th,
  td {
    text-align: left;
    padding: 0.5rem;
  }
  td {
    border-bottom: 1px solid hsl(0, 0%, 85%);
  }
  thead th {
    border-bottom: 2px solid hsl(0, 0%, 70%);
  }
  tfoot th {
    border-top: 2px solid hsl(0, 0%, 70%);
  }

  /* Center align author name, use small caps and add vertical spacing  */
  .author {
    margin: 0.85rem 0;
    font-variant-caps: small-caps;
    text-align: center;
  }

  /* Make footnote text smaller and left align it (looks bad with long URLs) */
  .footnotes p {
    text-align: left;
    line-height: 1.5;
    font-size: 85%;
    margin-bottom: 0.4rem;
  }
  .footnotes {
    border-top: 1px solid hsl(0, 0%, 39%);
  }

  /* Center title and paragraph */
  .abstract,
  .abstract p {
    text-align: center;
  }
  .abstract {
    margin: 2.25rem 0;
  }

  /* Heading typography */
  h1 {
    font-size: 2.5rem;
    line-height: 3.25rem;
    margin-bottom: 1.625rem;
  }

  h2 {
    font-size: 1.7rem;
    line-height: 2rem;
    margin-top: 3rem;
    font-weight: 600;
    letter-spacing: -1px;
  }

  h3 {
    font-size: 1.4rem;
    margin-top: 2.5rem;
    font-weight: 600;
    letter-spacing: -1px;
  }

  h4 {
    font-size: 1.2rem;
    margin-top: 2rem;
    font-weight: 600;
    letter-spacing: -1px;
  }

  h5 {
    font-size: 1rem;
    margin-top: 1.8rem;
  }

  h6 {
    font-size: 1rem;
    font-style: italic;
    font-weight: normal;
    margin-top: 2.5rem;
  }

  h3,
  h4,
  h5,
  h6 {
    line-height: 1.625rem;
  }

  h1 + h2 {
    margin-top: 1.625rem;
  }

  h2 + h3,
  h3 + h4,
  h4 + h5 {
    margin-top: 0.8rem;
  }

  h5 + h6 {
    margin-top: -0.8rem;
  }

  h2,
  h3,
  h4,
  h5,
  h6 {
    margin-bottom: 0.8rem;
  }
}
</style>
