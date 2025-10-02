import type { Config } from 'tailwindcss'

import { Colors } from './src/fixtures/colors'

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        transparent: 'transparent',
        current: 'currentColor',
        white: '#FFFFFF',
        orange: '#F2994A',
        primary: {
          DEFAULT: Colors.primary,
          25: Colors.primary25,
          50: Colors.primary50,
          100: Colors.primary100,
          200: Colors.primary200,
          300: Colors.primary300,
          400: Colors.primary400,
          500: Colors.primary500,
          600: Colors.primary600,
          700: Colors.primary700,
          800: Colors.primary800,
          900: Colors.primary900,
        },
        grey: {
          DEFAULT: Colors.grey,
          50: Colors.grey50,
          100: Colors.grey100,
          200: Colors.grey200,
          300: Colors.grey300,
          400: Colors.grey400,
          500: Colors.grey500,
          600: Colors.grey600,
          700: Colors.grey700,
          800: Colors.grey800,
          900: Colors.grey900,
          1000: Colors.cardBorderGrey,
        },
        light: {
          1: Colors.bgLight1,
          2: Colors.bgLight2,
          3: Colors.bgLight3,
          4: Colors.greenHighlight,
        },
        textPrimary: Colors.textPrimary,
        textSecondary: Colors.textSecondary,
        textTertiary: Colors.textTertiary,
        divider: Colors.dividers,
        stroke: Colors.stroke,
        disabled: Colors.disabled,
        greyIcon: Colors.grey,
        greySub: Colors.greySub,
        disabledBorder: Colors.disabledBorder,
        disabledCheckedBg: Colors.disabledCheckedBg,
        disabledBg: Colors.disabledBg,
        highlight: {
          1: Colors.highlight1,
          2: Colors.highlight2,
          3: Colors.highlight3,
        },
        greenHighlight: Colors.greenHighlight,
        primaryIcon: Colors.primary,
        success: {
          DEFAULT: Colors.success,
          500: Colors.success500,
        },
        warning: {
          DEFAULT: Colors.warning,
          500: Colors.warning500,
        },
        error: {
          DEFAULT: Colors.error,
          500: Colors.error500,
          600: Colors.error600,
          700: Colors.error700,
        },
        info: {
          DEFAULT: Colors.info,
          500: Colors.info500,
        },
        darkBlue: Colors.darkBlue,
        lightBlue: Colors.lightBlue,
        bagDivider: Colors.bagDivider,
        lightYellow: Colors.lightYellow,
        rescheduleYellow: Colors.yellow,
        darkLabel: Colors.darkLabel,
        iconBackground: {
          1: Colors.letterIconBackground1,
          2: Colors.letterIconBackground2,
          3: Colors.letterIconBackground3,
          4: Colors.letterIconBackground4,
          5: Colors.letterIconBackground5,
          6: Colors.letterIconBackground6,
          7: Colors.letterIconBackground7,
          8: Colors.letterIconBackground8,
          9: Colors.letterIconBackground9,
          10: Colors.letterIconBackground10,
        },
        titanWhite: Colors.titanWhite,
        statusBackground: {
          FA: Colors.statusBackgroundForApproval,
          FR: Colors.statusBackgroundForRevision,
          REV: Colors.yellow,
          REW: Colors.error500,
        },
      },
      textColor: {
        primary: '#265329',
        secondary: '#6C757D',
        formInput: '#343A40',
      },
      backgroundColor: {
        primary: '#265329',
        ['primary-50']: Colors.primary50,
        secondary: '#e9eee9',
      },
      keyframes: {
        'caret-blink': {
          '0%,70%,100%': {
            opacity: '1',
          },
          '20%,50%': {
            opacity: '0',
          },
        },
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'caret-blink': 'caret-blink 1.25s ease-out infinite',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [],
} satisfies Config
