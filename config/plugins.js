module.exports = () => ({
     upload: {
    config: {
      providerOptions: {
        localServer: {
          maxage: 300000,
        },
      },
      breakpoints: false, // disable image optimization
    },
  },
});
