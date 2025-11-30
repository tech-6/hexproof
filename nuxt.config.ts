// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-11-30',
  devtools: {enabled: true},
  nitro: {
    preset: 'cloudflare-module',
    cloudflare: {
      deployConfig: true,
      wrangler: {
        vars: {
          DISCORD_CLIENT_ID: "1444526341830737931"
        },
        durable_objects: {
          bindings: [
            {
              name: 'HEXPROOF_GAME_DO',
              class_name: 'HexproofGameDO'
            }
          ]
        },
        d1_databases: [
          {
            binding: 'HEXPROOF_DB',
            database_name: 'hexproof-db',
            database_id: "a15e18cf-97c5-4480-ace9-687f1d7771d6",
            preview_database_id: "6492c39d-2c76-4c40-ab42-6843cfb4bda3"
          }
        ],
        observability: {
          enabled: true,
          head_sampling_rate: 1,
          logs: {
            enabled: true,
            head_sampling_rate: 1,
            invocation_logs: true
          },
        }
      }
    }
  },
  modules: ['@nuxt/ui', '@nuxt/eslint', '@nuxt/hints'],
  css: ['~/assets/style.css'],
  runtimeConfig: {
    discord_client_secret: process.env.DISCORD_CLIENT_SECRET,
    public: {
      discord_client_id: process.env.DISCORD_CLIENT_ID
    }
  }
})
