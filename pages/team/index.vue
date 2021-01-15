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
};
</script>
