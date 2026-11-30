import localFont from 'next/font/local'

// archivo es variable, el ancho lo cambio en el css con font-variation-settings 'wdth'
export const archivo = localFont({
  src: '../fonts/archivo-wdth.woff2',
  weight: '100 900',
  variable: '--font-archivo',
})

export const mono = localFont({
  src: [
    { path: '../fonts/jbmono-400.woff2', weight: '400' },
    { path: '../fonts/jbmono-500.woff2', weight: '500' },
  ],
  variable: '--font-mono',
})
