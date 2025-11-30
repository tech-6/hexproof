<script setup lang="ts">

import type {NavigationMenuItem} from "#ui/components/NavigationMenu.vue";

const route = useRoute()

const items = computed<NavigationMenuItem[]>(() => [
  {
    icon: 'i-streamline-entertainment-play-list-2-player-television-movies-slider-media-tv-players-video',
    label: 'Play',
    to: '/play/games',
    active: route.path.startsWith('/play')
  },
  {
    icon: 'i-streamline-cards',
    label: 'Decks',
    to: '/decks/list',
    active: route.path.startsWith('/decks')
  },
  {
    icon: 'i-streamline:user-circle-single',
    label: 'Account',
    to: '/@me',
    active: route.path.startsWith('/@me')
  }
])

</script>
<template>
  <UApp>
    <NuxtRouteAnnouncer/>
    <UHeader mode="drawer">
      <template #title>Hexproof</template>
      <UNavigationMenu :items="items"/>
      <template #right>
        <ULink to="/@me">
          <UAvatar
            src="https://cdn.discordapp.com/avatars/526909627271741471/2e02a5171a7a78a49a913e2963d1a3d7.png?size=128"/>
        </ULink>
      </template>
      <template #body>
        <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5"/>
      </template>
    </UHeader>
    <UMain>
      <UPage>
        <NuxtPage/>
      </UPage>
    </UMain>
    <UFooter>
      <template #left>
        <div>
          <p class="text-muted text-sm">Made with 🖤 in the 🇺🇸</p>
          <p class="text-muted text-xs">Copyright Hexproof © {{ new Date().getFullYear() }}</p>
        </div>
      </template>
      <template #right>


        <p class="text-muted text-xs">
          Portions of Hexproof are unofficial Fan Content permitted under the
          <NuxtLink class="underline" to="https://company.wizards.com/en/legal/fancontentpolicy"
                    external>Wizards of the Coast Fan Content Policy.
          </NuxtLink>
          The information and graphics presented on this site about Magic: The Gathering,
          including card images and mana symbols, is copyright Wizards of the Coast, LLC. Hexproof
          is
          not produced by or endorsed by Wizards of the Coast.
        </p>
      </template>

    </UFooter>
  </UApp>
</template>
