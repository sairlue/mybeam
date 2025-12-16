<template>
  <div class="invisible-page">

    <!-- 导航组件封装 -->
    <Navigation></Navigation>
    <div class="container-xl top">
      <div class="computer">
        <img :src="`${pageData.banner_image_tc}?x-oss-process=style/style`" alt="Invisible" />
      </div>
      <div class="move">
        <img :src="`${pageData.mob_banner_image_tc}?x-oss-process=style/style`" alt="Invisible" />
      </div>
    </div>
    <div class="container-xl Invisible">
      <div class="row" v-html="pageData.invisible_content_tc"> </div>
    </div>
    <div class="container-xl boy">
      <img :src="pageData.invisible_section_banner" alt="Mybeame Invisible" />
    </div>
    <div class="container-xl Compared">
      <img :src="pageData.compare_image_tc" alt="Mybeame Invisible" />
    </div>
    <div class="container-xl">
      <div class="row">
        <div class="col-lg-3"></div>
        <div class="col-lg-6 Suit" v-html="pageData.invisible_aligner_content_tc"></div>
        <div class="col-lg-3"></div>
      </div>
    </div>
    <div class="container-xl correction-process">
      <div class="process">
        <router-link :to="`/${pageData.correction_link_tc}`">
          {{ pageData.correction_title_tc }} <img src="../img/button icon_4@2x.png" alt="Mybeame Invisible" />
        </router-link>
      </div>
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
    const fetchdata = await fetch(`https://p201.visibleone.io/api/invisible-page`)
      .then(res => res.json())
    return { fetchdata }
  },

  head() {
    const title = this.fetchdata;
    return {
      title: 'Beame Clear Aligners - 香港隱形牙套 | 關於隱形矯正',
      link: [{
        rel: 'canonical',
        href: 'https://beamealigners.com/invisible'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/invisible',
        hreflang: 'zh-hk'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-en/invisible',
        hreflang: 'zh-en'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-mo/invisible',
        hreflang: 'zh-mo'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/invisible',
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
    }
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
@import '~assets/invisible.css';

.Compared>img {
  width: 40%;
}

.correction-process .process {
  margin: 30px 0 45px;
}

.correction-process .process>a>img {
  width: 24px;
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

@media all and (max-width: 992px) {
  .invisible-page .Compared>img {
    width: 60%;
  }

  .invisible-page .Suit {
    padding: 0 20px;
  }
}

@media all and (max-width: 570px) {
  .invisible-page .Compared>img {
    width: 85%;
  }
}
</style>