const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,

  pages: {
    index: {
      entry: 'src/main.js',           // Ovo je default
      template: 'public/index.html',  // Ovo je default
      filename: 'index.html',         // Ovo je default
      title: 'Learning Analytics Dashboard',  // <-- OVDJE PROMIJENI IME!
    }
  },

  pluginOptions: {
    vuetify: {
			// https://github.com/vuetifyjs/vuetify-loader/tree/next/packages/vuetify-loader
		}
  }
})
