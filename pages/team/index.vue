<template>
  <div class="bg-white">
    <div class="mx-auto py-12 px-4 max-w-5xl md:px-6 lg:px-8 lg:py-24">
      <ul class="space-y-12 md:space-y-0 md:-mt-8 lg:gap-x-8 lg:space-y-0" :key="members.map((m) => m.name).join('-')">
        <client-only>
          <li v-for="member in randomizedMembers" class="md:py-8" :key="member.name">
            <team-member :member="member" :key="member.name" />
          </li>
          <template slot="placeholder">
            <li v-for="member in members" class="md:py-8" :key="member.name">
              <team-member :member="member" :key="member.name" />
            </li>
          </template>
        </client-only>
      </ul>
    </div>
  </div>
</template>

<script>
import TeamMember from '@/components/UI/TeamMember.vue';
import { getRandomTeam, members } from '@/helpers/team';

const meta = {
  title: `ChurnKey | Team.`,
  description: `Meet the team behind ChurnKey and find links to the founders' social media pages for following them online.`,
  image: 'https://churnkey.co/img/og-image.jpg',
};
export default {
  name: 'Team',
  components: {
    TeamMember,
  },
  data() {
    const randomizedMembers = getRandomTeam();
    return {
      randomizedMembers,
      members,
    };
  },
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
        { hid: 'og:type', property: 'og:type', content: 'website' },
        { hid: 'og:url', property: 'og:url', content: `https://churnkey.co/team/` },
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
