
import * as esbuild from 'esbuild'
import path from 'node:path'
import { aliasPath } from 'esbuild-plugin-alias-path'

const watch = process.argv.includes('--watch')

const aliases = aliasPath({
  alias: {
    '#domain/*': path.resolve('Src/Core/Domain'),
    '#errors/*': path.resolve('Src/Core/Errors'),
    '#use-cases/*': path.resolve('Src/Core/Use-cases'),
    '#repository': path.resolve('Src/Core/Repositories/repository.js'),
    '#taskRepository': path.resolve('Src/Persistence/BankTask.js'),
    '#components/*': path.resolve('Src/Components'),
  }
})

const options = {
  entryPoints: ['Src/main.jsx'],
  bundle: true,
  platform: 'browser',
  format: 'iife',
  outdir: 'Dist',
  jsx: 'automatic',
  sourcemap: false,

  plugins: [
    aliases
  ],

  assetNames: '[name]',
  loader: {
    '.svg': 'file',
    '.html': 'file'
  }
}

if (watch) {
  const ctx = await esbuild.context(options)
  await ctx.watch()

  console.log('Watching for changes...')
} else {
  await esbuild.build(options)
}
