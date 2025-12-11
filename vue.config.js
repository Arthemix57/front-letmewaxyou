module.exports = {
  devServer:{
    proxy:
    {
      '/api': {
        target: 'https://letmewaxyou.com',
        changeOrigin: true,
        pathRewrite: {
          '^/api': ''
        }
      }
    }
  },
}