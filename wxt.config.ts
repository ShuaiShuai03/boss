import ui from '@nuxt/ui/vite'
import vueJsx from '@vitejs/plugin-vue-jsx'
import tailwindShadowDOM from 'vite-plugin-tailwind-shadowdom'
import { defineConfig } from 'wxt'

import { version } from './package.json'

const configuredVersion = process.env.VITE_VERSION?.trim()
const buildVersion =
  configuredVersion && /^\d+(?:\.\d+){0,3}$/.test(configuredVersion) ? configuredVersion : version

const opaqueSubtleTones = {
  primary:
    'bg-(color:--cr-acc-soft) text-(color:--cr-acc-on) ring ring-inset ring-(color:--cr-acc)',
  success: 'bg-(color:--cr-ok-soft) text-(color:--cr-ok-on) ring ring-inset ring-(color:--cr-ok)',
  info: 'bg-(color:--cr-info-soft) text-(color:--cr-info-on) ring ring-inset ring-(color:--cr-info)',
  warning:
    'bg-(color:--cr-warn-soft) text-(color:--cr-warn-on) ring ring-inset ring-(color:--cr-warn)',
  error: 'bg-(color:--cr-err-soft) text-(color:--cr-err-on) ring ring-inset ring-(color:--cr-err)',
}

const opaqueSubtle = (slot: 'root' | 'base') =>
  Object.entries(opaqueSubtleTones).map(([color, tone]) => ({
    color,
    variant: 'subtle',
    class: { [slot]: tone },
  }))

const opaqueButtonStates = [
  {
    color: 'primary',
    variant: 'solid',
    class: 'hover:bg-(color:--cr-acc2) active:bg-(color:--cr-acc2)',
  },
  {
    color: 'primary',
    variant: 'outline',
    class:
      'text-(color:--cr-acc-on) hover:bg-(color:--cr-acc-soft) active:bg-(color:--cr-acc-soft)',
  },
  {
    color: 'primary',
    variant: 'soft',
    class:
      'text-(color:--cr-acc-on) bg-(color:--cr-acc-soft) hover:bg-(color:--cr-acc-soft2) active:bg-(color:--cr-acc-soft2) disabled:bg-(color:--cr-acc-soft) aria-disabled:bg-(color:--cr-acc-soft)',
  },
  {
    color: 'primary',
    variant: 'subtle',
    class:
      'text-(color:--cr-acc-on) bg-(color:--cr-acc-soft) hover:bg-(color:--cr-acc-soft2) active:bg-(color:--cr-acc-soft2) disabled:bg-(color:--cr-acc-soft) aria-disabled:bg-(color:--cr-acc-soft)',
  },
  {
    color: 'primary',
    variant: 'ghost',
    class:
      'text-(color:--cr-acc-on) hover:bg-(color:--cr-acc-soft) active:bg-(color:--cr-acc-soft)',
  },
  {
    color: 'primary',
    variant: 'link',
    class:
      'text-(color:--cr-acc-on) hover:text-(color:--cr-acc2) active:text-(color:--cr-acc2) disabled:text-(color:--cr-acc-on) aria-disabled:text-(color:--cr-acc-on)',
  },
  {
    color: 'secondary',
    variant: 'solid',
    class: 'hover:bg-(color:--cr-ai-hover) active:bg-(color:--cr-ai-hover)',
  },
  {
    color: 'secondary',
    variant: 'outline',
    class: 'text-(color:--cr-ai-on) hover:bg-(color:--cr-ai-soft) active:bg-(color:--cr-ai-soft)',
  },
  {
    color: 'secondary',
    variant: 'soft',
    class:
      'text-(color:--cr-ai-on) bg-(color:--cr-ai-soft) hover:bg-(color:--cr-ai-soft2) active:bg-(color:--cr-ai-soft2) disabled:bg-(color:--cr-ai-soft) aria-disabled:bg-(color:--cr-ai-soft)',
  },
  {
    color: 'secondary',
    variant: 'subtle',
    class:
      'text-(color:--cr-ai-on) bg-(color:--cr-ai-soft) hover:bg-(color:--cr-ai-soft2) active:bg-(color:--cr-ai-soft2) disabled:bg-(color:--cr-ai-soft) aria-disabled:bg-(color:--cr-ai-soft)',
  },
  {
    color: 'secondary',
    variant: 'ghost',
    class: 'text-(color:--cr-ai-on) hover:bg-(color:--cr-ai-soft) active:bg-(color:--cr-ai-soft)',
  },
  {
    color: 'secondary',
    variant: 'link',
    class:
      'text-(color:--cr-ai-on) hover:text-(color:--cr-ai-hover) active:text-(color:--cr-ai-hover) disabled:text-(color:--cr-ai-on) aria-disabled:text-(color:--cr-ai-on)',
  },
  {
    color: 'success',
    variant: 'solid',
    class: 'hover:bg-(color:--cr-ok-hover) active:bg-(color:--cr-ok-hover)',
  },
  {
    color: 'success',
    variant: 'outline',
    class: 'text-(color:--cr-ok-on) hover:bg-(color:--cr-ok-soft) active:bg-(color:--cr-ok-soft)',
  },
  {
    color: 'success',
    variant: 'soft',
    class:
      'text-(color:--cr-ok-on) bg-(color:--cr-ok-soft) hover:bg-(color:--cr-ok-soft2) active:bg-(color:--cr-ok-soft2) disabled:bg-(color:--cr-ok-soft) aria-disabled:bg-(color:--cr-ok-soft)',
  },
  {
    color: 'success',
    variant: 'subtle',
    class:
      'text-(color:--cr-ok-on) bg-(color:--cr-ok-soft) hover:bg-(color:--cr-ok-soft2) active:bg-(color:--cr-ok-soft2) disabled:bg-(color:--cr-ok-soft) aria-disabled:bg-(color:--cr-ok-soft)',
  },
  {
    color: 'success',
    variant: 'ghost',
    class: 'text-(color:--cr-ok-on) hover:bg-(color:--cr-ok-soft) active:bg-(color:--cr-ok-soft)',
  },
  {
    color: 'success',
    variant: 'link',
    class:
      'text-(color:--cr-ok-on) hover:text-(color:--cr-ok-hover) active:text-(color:--cr-ok-hover) disabled:text-(color:--cr-ok-on) aria-disabled:text-(color:--cr-ok-on)',
  },
  {
    color: 'info',
    variant: 'solid',
    class: 'hover:bg-(color:--cr-info-hover) active:bg-(color:--cr-info-hover)',
  },
  {
    color: 'info',
    variant: 'outline',
    class:
      'text-(color:--cr-info-on) hover:bg-(color:--cr-info-soft) active:bg-(color:--cr-info-soft)',
  },
  {
    color: 'info',
    variant: 'soft',
    class:
      'text-(color:--cr-info-on) bg-(color:--cr-info-soft) hover:bg-(color:--cr-info-soft2) active:bg-(color:--cr-info-soft2) disabled:bg-(color:--cr-info-soft) aria-disabled:bg-(color:--cr-info-soft)',
  },
  {
    color: 'info',
    variant: 'subtle',
    class:
      'text-(color:--cr-info-on) bg-(color:--cr-info-soft) hover:bg-(color:--cr-info-soft2) active:bg-(color:--cr-info-soft2) disabled:bg-(color:--cr-info-soft) aria-disabled:bg-(color:--cr-info-soft)',
  },
  {
    color: 'info',
    variant: 'ghost',
    class:
      'text-(color:--cr-info-on) hover:bg-(color:--cr-info-soft) active:bg-(color:--cr-info-soft)',
  },
  {
    color: 'info',
    variant: 'link',
    class:
      'text-(color:--cr-info-on) hover:text-(color:--cr-info-hover) active:text-(color:--cr-info-hover) disabled:text-(color:--cr-info-on) aria-disabled:text-(color:--cr-info-on)',
  },
  {
    color: 'warning',
    variant: 'solid',
    class: 'hover:bg-(color:--cr-warn-hover) active:bg-(color:--cr-warn-hover)',
  },
  {
    color: 'warning',
    variant: 'outline',
    class:
      'text-(color:--cr-warn-on) hover:bg-(color:--cr-warn-soft) active:bg-(color:--cr-warn-soft)',
  },
  {
    color: 'warning',
    variant: 'soft',
    class:
      'text-(color:--cr-warn-on) bg-(color:--cr-warn-soft) hover:bg-(color:--cr-warn-soft2) active:bg-(color:--cr-warn-soft2) disabled:bg-(color:--cr-warn-soft) aria-disabled:bg-(color:--cr-warn-soft)',
  },
  {
    color: 'warning',
    variant: 'subtle',
    class:
      'text-(color:--cr-warn-on) bg-(color:--cr-warn-soft) hover:bg-(color:--cr-warn-soft2) active:bg-(color:--cr-warn-soft2) disabled:bg-(color:--cr-warn-soft) aria-disabled:bg-(color:--cr-warn-soft)',
  },
  {
    color: 'warning',
    variant: 'ghost',
    class:
      'text-(color:--cr-warn-on) hover:bg-(color:--cr-warn-soft) active:bg-(color:--cr-warn-soft)',
  },
  {
    color: 'warning',
    variant: 'link',
    class:
      'text-(color:--cr-warn-on) hover:text-(color:--cr-warn-hover) active:text-(color:--cr-warn-hover) disabled:text-(color:--cr-warn-on) aria-disabled:text-(color:--cr-warn-on)',
  },
  {
    color: 'error',
    variant: 'solid',
    class: 'hover:bg-(color:--cr-err-hover) active:bg-(color:--cr-err-hover)',
  },
  {
    color: 'error',
    variant: 'outline',
    class:
      'text-(color:--cr-err-on) hover:bg-(color:--cr-err-soft) active:bg-(color:--cr-err-soft)',
  },
  {
    color: 'error',
    variant: 'soft',
    class:
      'text-(color:--cr-err-on) bg-(color:--cr-err-soft) hover:bg-(color:--cr-err-soft2) active:bg-(color:--cr-err-soft2) disabled:bg-(color:--cr-err-soft) aria-disabled:bg-(color:--cr-err-soft)',
  },
  {
    color: 'error',
    variant: 'subtle',
    class:
      'text-(color:--cr-err-on) bg-(color:--cr-err-soft) hover:bg-(color:--cr-err-soft2) active:bg-(color:--cr-err-soft2) disabled:bg-(color:--cr-err-soft) aria-disabled:bg-(color:--cr-err-soft)',
  },
  {
    color: 'error',
    variant: 'ghost',
    class:
      'text-(color:--cr-err-on) hover:bg-(color:--cr-err-soft) active:bg-(color:--cr-err-soft)',
  },
  {
    color: 'error',
    variant: 'link',
    class:
      'text-(color:--cr-err-on) hover:text-(color:--cr-err-hover) active:text-(color:--cr-err-hover) disabled:text-(color:--cr-err-on) aria-disabled:text-(color:--cr-err-on)',
  },
  {
    color: 'neutral',
    variant: 'solid',
    class: 'hover:bg-(color:--cr-fg2) active:bg-(color:--cr-fg2)',
  },
  { color: 'neutral', variant: 'soft', class: 'hover:bg-accented active:bg-accented' },
  { color: 'neutral', variant: 'subtle', class: 'hover:bg-accented active:bg-accented' },
]

const matches = ['*://zhipin.com/*', '*://*.zhipin.com/*']

export default defineConfig({
  srcDir: 'src',
  outDirTemplate: '{{browser}}-mv{{manifestVersion}}',
  modules: ['@wxt-dev/module-vue'],

  vite: () => ({
    define: {
      __APP_VERSION__: JSON.stringify(buildVersion),
      __BOSS_HELPER_TEST_OPEN_SHADOW__: JSON.stringify(
        process.env.BOSS_HELPER_TEST_OPEN_SHADOW === '1',
      ),
    },
    ssr: {
      noExternal: [
        '@webext-core/storage',
        '@webext-core/messaging',
        '@webext-core/proxy-service',
        '@nuxt/ui',
      ],
    },
    plugins: [
      vueJsx(),
      ui({
        // autoImport: false,
        // components: false,
        colorMode: false,
        router: false,
        prose: false,
        ui: {
          colors: {
            primary: 'teal',
            neutral: 'gray',
            warning: 'orange',
            success: 'emerald',
            error: 'rose',
          },
          badge: {
            slots: {
              base: 'tabular-nums',
            },
            compoundVariants: opaqueSubtle('base'),
            defaultVariants: {
              color: 'neutral',
              variant: 'subtle',
            },
          },
          alert: {
            slots: {
              root: 'rounded-(--cr-r-md) px-4 py-2',
              description: 'opacity-100',
            },
            compoundVariants: opaqueSubtle('root'),
            defaultVariants: {
              orientation: 'horizontal',
            },
          },
          button: {
            slots: {
              base: 'cursor-pointer rounded-(--cr-r-md)',
            },
            compoundVariants: opaqueButtonStates,
          },
          tabs: {
            slots: {
              list: 'rounded-(--cr-r-md)',
              trigger: 'cursor-pointer rounded-(--cr-r-sm)',
            },
          },
          link: {
            base: 'no-underline hover:underline',
          },
          formField: {
            slots: {
              // container: 'flex flex-1',
              // root: 'justify-start items-center',
            },
            defaultVariants: {
              orientation: 'horizontal',
            },
          },
          modal: {
            slots: {
              overlay: 'z-200',
              content: 'z-220 divide-primary/30',
              header: 'px-5 py-4 sm:px-6',
              body: 'p-5 sm:px-6',
              footer: 'justify-end px-5 py-4 sm:px-6',
            },
            variants: {
              fullscreen: {
                false: {
                  content: 'rounded-(--cr-r-lg) shadow-(--cr-shadow-2)',
                },
              },
            },
          },
          chatMessage: {
            variants: {
              side: {
                right: {
                  container: 'flex-row-reverse justify-start',
                },
              },
            },
          },
          slideover: {
            slots: {
              content: 'z-9999 divide-primary/30 sm:shadow-(--cr-shadow-2)',
              header: 'px-5 py-4 sm:px-6',
              footer: 'px-5 py-4 sm:px-6',
            },
            variants: {
              inset: {
                true: {
                  content: 'rounded-(--cr-r-lg)',
                },
              },
            },
          },
        },
      }),
      tailwindShadowDOM(),
    ],
  }),
  dev: {},
  manifest: {
    default_locale: 'zh_CN',
    version: buildVersion,
    name: '__MSG_extName__',
    description: '__MSG_extDescription__',
    permissions: ['storage', 'notifications', 'alarms', 'scripting', 'tabs'],
    web_accessible_resources: [
      {
        resources: ['chat-socket-main-world.js'],
        matches,
      },
    ],
    host_permissions: [
      '*://zhipin.com/*',
      '*://*.zhipin.com/*',
      'http://localhost/*',
      'http://127.0.0.1/*',
      'http://[::1]/*',
    ],
    key: 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAxCHedeutoVPRmAkHsKoev5NdPRNcre8U1Z7a1MbceU7BQRIkMhiIApkBpvoTW30dcUQ/V3UOB6v4Crvkr40Hjr8u1uygcWynl12/+gIcNriIKgZh+udWCkKCFHs5pFEdoXUaQqym+eEBkJCo5HwgxYkxXA94/a2Vtnd5u7Mk0nWyk40qx1wxATYEi10C5L82U32F6KgvIY7YqhtFaM9N2utW4rlbtMgeEOEANG6fo4IBhEM/+n5kbch5K2KAH70fMKUq9aOj43b3gTM4mT90tF1jfMRgLW26d6zfUhMQBG2SqQSc6AoN25r+Q5D79OcezUE1S8iBkzb1MM2GfkFxJQIDAQAB',
    browser_specific_settings: {
      gecko: {
        id: '{1b66669d-c871-43f3-8c0c-d8a1c0566071}',
        strict_min_version: '128.0',
      },
    },
  },
  webExt: {
    disabled: true,
  },
})
