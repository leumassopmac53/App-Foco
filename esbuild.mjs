import * as esbuild from 'esbuild'

const watch = process.argv.includes('--watch')

const options = {
  entryPoints: ['Src/main.jsx'],
  bundle: true,
  platform: 'browser',
  format: 'iife',
  outdir: 'Dist',
  jsx: 'automatic',
  sourcemap: true,
  alias: {
    '#domain/*': './Src/Core/Domain/*',
    '#errors/*': './Src/Core/Errors/*',
    '#use-cases/*': './Src/Core/Use-cases/*',
    '#repository': './Src/Core/Repositories/repository.js'
  }
}

if (watch) {
  const ctx = await esbuild.context(options)
  await ctx.watch()

  console.log('Watching for changes...')
} else {
  await esbuild.build(options)
}