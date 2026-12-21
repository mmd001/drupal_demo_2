// postcss.config.js
import postcssImport from 'postcss-import'
import postcssNesting from 'postcss-nesting'
import postcssCustomMedia from 'postcss-custom-media'
import pxtorem from 'postcss-pxtorem'
import autoprefixer from 'autoprefixer'
import cssnano from 'cssnano'

export default {
  plugins: [
    postcssImport(),
    postcssNesting(),
    postcssCustomMedia(),
    pxtorem({
      rootValue: 16,
      propList: ['*', '!border', '!box-shadow'],
      selectorBlackList: ['.no-rem'],
      replace: true,
      mediaQuery: true,
      minPixelValue: 2
    }),
    autoprefixer(),
    cssnano({ preset: 'default' })
  ]
}
