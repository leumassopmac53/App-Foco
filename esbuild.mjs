import * as esbuild from 'esbuild'

const watch = process.argv.includes('--watch')

const options = {
  entryPoints: [
    'Src/**/*.jsx',
    'Src/**/*.js',
    'Src/**/*.css'
  ],
  bundle: false,
  outdir: 'Dist',
  loader: {
    '.jsx': 'jsx'
  },
  sourcemap: true
}

if (watch) {
  const ctx = await esbuild.context(options)
  await ctx.watch()

  console.log('Watching for changes...')
} else {
  await esbuild.build(options)
}