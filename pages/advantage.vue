<template>
  <div class="advantage-page">

    <!-- 导航组件封装 -->
    <Navigation></Navigation>
    <div class="container-xl top">
      <div class="computer">
        <img :src="`${pageData.banner_image_tc}?x-oss-process=style/style`" alt="">
      </div>
      <div class="move">
        <img :src="`${pageData.mob_banner_image_tc}?x-oss-process=style/style`" alt="">
      </div>
    </div>
    <div class="container-xl our-advantage">
      <div class="row advantage" v-html="pageData.advantage_content_tc"></div>
    </div>
    <div class="container-xl">
      <div class="row prove" v-html="pageData.certificate_content_tc"></div>
    </div>
    <div class="container-xl live">
      <h2>{{ pageData.light_shine_title_tc }}</h2>
      <div class="row Yours" v-html="pageData.light_shine_content_tc"></div>
    </div>
    <div class="container-xl shine">
      <div class="row" v-html="pageData.be_you_section_content_tc"></div>
    </div>
    <!-- 底部组件封装 -->
    <Bottom></Bottom>
    <ClientIp></ClientIp>
  </div>
</template>
<script>
import Navigation from "@/components/Navigation.vue";
import Bottom from "@/components/Bottom.vue";
import { getPage } from "@/api/outpatient";
import axios from '@/plugins/service';
import ClientIp from "@/components/ClientIp.vue";
export default {
  async asyncData({ params }) {
    const fetchdata = await fetch(`https://p201.visibleone.io/api/advantage-page`)
      .then(res => res.json())
    return { fetchdata }
  },
  head() {
    const title = this.fetchdata;
    console.log(title);
    return {
      title: 'Beame Clear Aligners - 香港隱形牙套 | 我們的優勢',
      link: [{
        rel: 'canonical',
        href: 'https://beamealigners.com/advantage'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/advantage',
        hreflang: 'zh-hk'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-en/advantage',
        hreflang: 'zh-en'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-mo/advantage',
        hreflang: 'zh-mo'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/advantage',
        hreflang: 'x-default'
      }
      ],
      meta: [
        {
          name: 'title',
          content: title.data.meta_title_tc,
        },
        {
          name: "description",
          content: title.data.meta_description_tc,
        },
      ],
    }
  },
  components: {
    Navigation,
    Bottom,
    ClientIp
  },
  data() {
    return {
      pageData: {},
      webURL: axios.defaults.webURL,
    };
  },
  mounted() {
    this.$root.$refs.loading.start();
    this.pageData = this.fetchdata.data
    this.$root.$refs.loading.finish();
  },
  methods: {

  },
};
</script>
<style>
@import '~assets/advantage.css';

/* .lasting > img {
  height: 50%;
} */

.Blooming>a>img {
  width: 16%;
  height: auto;
  margin-bottom: 40px;
}

h2,
h3,
h4,
h5,
button,
a {
  font-family: "GenSenMaruGothicTW-Bold";
}

p,
span,
div {
  font-family: "GenSenMaruGothicTW-Regular";
}
</style>