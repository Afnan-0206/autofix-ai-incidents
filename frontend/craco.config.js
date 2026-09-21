// craco.config.js — Override CRA's PostCSS config to support Tailwind CSS v4
module.exports = {
  style: {
    postcss: {
      mode: 'extends',
      plugins: [
        require('@tailwindcss/postcss'),
      ],
    },
  },
}
