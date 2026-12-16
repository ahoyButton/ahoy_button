module.exports = {
    productionSourceMap: false,
    chainWebpack: (config) => {
        config.plugin('eslint').use(require('eslint-webpack-plugin'), [{
            extensions: ['js', 'vue']
        }])
        config.plugin('html').tap((args) => {
            args[0].title = process.env.VUE_APP_TITLE
            return args
        })
    },
}
