/**
 * Vite configuration for Demo Theme 2
 *
 * This configuration handles:
 * - Compiling PostCSS files from `src/css` and `components/`
 * - Generating SVG sprites from `src/icons`
 * - Copying compiled CSS from `dist/css` back to the theme source folder
 * - Cleaning empty folders after moving CSS
 * - Providing multiple entry points for Rollup build
 */

import { defineConfig } from 'vite';
import { resolve, join, relative } from 'path';
import { globSync } from 'glob';
import svgSpritePlugin from '@pivanov/vite-plugin-svg-sprite';
import copy from 'rollup-plugin-copy';

/**
 * Glob patterns for CSS files
 * ''      => global CSS in src/css
 * 'css'   => component CSS in components/
 */
const cssGlob = {
  '': 'src/css/**/*.pcss.css',
  'css': 'components/**/*.pcss.css',
};

/**
 * Icon libraries configuration for SVG sprite generation
 */
const iconLibs = {
  default: ['src/icons'],
};

export default defineConfig(() => {
  const projectRoot = __dirname;

  /**
   * Build multiple entry points for Rollup
   * - Converts glob matches into key-value object for Rollup input
   * - Removes 'src/' prefix from paths
   * - Strips '.pcss.css' extension
   */
  const entries = Object.entries(cssGlob).reduce((acc, [folder, pattern]) => {
    const files = globSync(join(projectRoot, pattern));
    files.forEach((file) => {
      let relativePath = relative(projectRoot, file);
      if (relativePath.startsWith('src/')) {
        relativePath = relativePath.slice(4); // remove src/
      }
      const outputKey = join(folder, relativePath).replace('.pcss.css', '');
      acc[outputKey] = resolve(projectRoot, file);
    });

    return acc;
  }, {});

  /**
   * Vite plugins
   * - SVG sprite plugin for icons
   * - Custom plugin to move compiled CSS back to theme source
   */
  const plugins = [
    ...Object.entries(iconLibs).map(([lib, folders]) =>
      svgSpritePlugin({
        iconDirs: folders,
        symbolId: '[name]',
        fileName: `${lib}-icons.svg`,
        svgDomId: 'svg-sprite',
        outputDir: '../img/sprites',
      }),
    ),
    copy({
      targets: [
        {
          src: 'dist/components/**/*.css',
          dest: './'
        }
      ],
      hook: 'writeBundle',
      flatten: false,
      verbose: true
    }),
  ];

  return {
    plugins,
    css: {
      postcss: true, // Enable PostCSS
    },
    build: {
      minify: process.env.NODE_ENV === 'production',
      rollupOptions: {
        input: entries, // Multi-entry points for Rollup
        output: {
          assetFileNames: (info) => {
            if (info.originalFileNames && info.originalFileNames.length > 0) {
              const orig = info.originalFileNames[0];

              if (orig.startsWith('components/') && orig.endsWith('.pcss.css')) {
                return orig.replace(/\.pcss\.css$/, '.css');
              }
            }

            return '[name][extname]';
          }
        },
      },
    },
  };
});
