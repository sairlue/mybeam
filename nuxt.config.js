export default {
  // Global page headers: https://go.nuxtjs.dev/config-head
  // server: {
  // port: 3001, // default: 3000
  //   host: '0.0.0.0' // default: localhost
  // },
  //target : 'static',
  target : 'server',

  head: {

    title: 'beame',
    htmlAttrs: {
      lang: 'cn'
    },
    meta: [{
        charset: 'utf-8'

      },
      {
        property: 'og:title',
        content: 'Beame | Straightening your teeth in an average of 6 months'
      },
      {
        property: 'og:description',
        content: 'Our personalised Teeth aligners will help you look better, feel better, do better without in-office visits for thousands less than a traditional orthodontist. Get started with a free scan at our BeameShop. Book an appointment now.'
      },
      {
        property: 'og:image',
        content: 'https://beame.oss-cn-hongkong.aliyuncs.com/meta/%40.png'
      },
      {
        property: 'og:url',
        content: 'https://www.mybeame.com'
      },
      {
        property: 'og:type',
        content: 'website'
      },
      {
        name: 'referrer',
        content: 'never'
      },
      {
        name: 'facebook-domain-verification',
        content: 'refs35u3phvsmsuz5g8buhoh2h1gev'
      },
      {
        name: 'google-site-verification',
        content: '2JehFBcdTNyhDxRlAYVuwQga53_VKYzioaKCpKoQfbA'
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1'
      },
      {
        hid: 'description',
        name: 'description',
        content: ''
      },
      {
        name: 'format-detection',
        content: 'telephone=no'
      },
    ],
    link: [{
        rel: 'icon',
        type: 'image/x-icon',
        href: '/biting.ico'
      },
      {
        rel: 'stylesheet',
        href: 'https://cdn.staticfile.org/twitter-bootstrap/5.1.1/css/bootstrap.min.css'
      },

    ],

    script: [{
        src: '/Facebook.js'
      },
      {
        src: 'https://cdn.staticfile.org/twitter-bootstrap/5.1.1/js/bootstrap.bundle.min.js'
      },
      {
        innerHTML: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'AW-11130772655');",
      },
      {
        async: true,
        src: "https://www.googletagmanager.com/gtag/js?id=AW-11130772655"
      },
      {
        // innerHTML: "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':" +
        //   "new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0]," +
        //   "j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=" +
        //   "'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);" +
        //   "})(window,document,'script','dataLayer','GTM-WZ795M7');"
      },
    ],
    noscript:[{
      // innerHTML:'<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WZ795M7" height="0" width="0" style="display:none;visibility:hidden"></iframe>',
      body: true
    }],

    __dangerouslyDisableSanitizers: ['innerHTML']
  },



  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
    'element-ui/lib/theme-chalk/index.css',
    {
      src: 'vant/lib/index.css'
    },
    '@/static/fonts/font.css',
    '@/assets/main.css'
    // 'css/font.css',
  ],


  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    '@/plugins/element-ui',
    // '@/plugins/components-youse',
    '@/plugins/gtag',
    {
      src: "@/plugins/vant-ui",
      ssr: true
    }
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    '@nuxtjs/composition-api/module',
    '@nuxtjs/google-analytics'
  ],
  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    '@nuxtjs/axios',
    '@nuxtjs/sitemap',
    '@nuxtjs/axios',
    '@nuxtjs/proxy',
    '@nuxt/content'
    // '@nuxtjs/auth'
  ],
  loading: '~/components/LoadingPage.vue',
  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    transpile: [/^element-ui/],
    transpile: [/^vant-ui/]
  },
  // generate: {
  //   routes: ['/blogdetail/1', '/blogdetail/2', '/blogdetail/3']
  // },
  sitemap: {
    path: '/sitemap.xml', // sitemap名稱，不用改
    hostname: 'https://mybeame.com', // 網址
    cacheTime: 1000 * 60 * 60 * 24, // 站點路由更新頻率，只在 generate: false有用
    gzip: true, // 生成 .xml.gz 檔的 sitemap
    //generate: false, // 允許使用 nuxt generate 生成
    // generate: {
    //   // create an array of all routes for generating static pages
    //   // careful, this is only used by `npm run generate`. These must match SPA mode routes
    //   routes: function () {
    //     return axios.get(
    //       'https://p201.visibleone.io/api/blog-page?page=1'
    //     )
    //     .then((response) => {
    //         let blogs = response.data.data.items.data.map((blog) => {
    //             return {
    //               route: '/blogdetail/' + blog.id,
    //               payload: blog
    //             }
    //         });
    //         return ['/blogdetail/', ...blogs]
    //      });
    //    }
    //  },
    // 排除不要的頁面路由
    exclude: [
      // '/secret',
      // '/admin/**'
    ],
    // 靜態頁面路徑
    defaults: {
      changefreq: 'daily',
      priority: 1,
      lastmod: new Date()
    }
  },
  //跨域 配置
  axios: {
    proxy: true,
    prefix: '/api/',
    credentials: true,
    webURL: 'http://p201.visibleone.io/',
    //webURL: 'http://localhost:8000/'
  },
  proxy: {
    '/api/': {
       target: 'https://p201.visibleone.io/', // 目标服务器ip
      // target: 'http://localhost:8000/',
      pathRewrite: {
        '^/api/': '/',
        changeOrigin: true
      }
    }
  }

}
