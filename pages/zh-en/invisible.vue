<template>
  <div class="invisible-page">

    <!-- 导航组件封装 -->
    <Navigationen></Navigationen>
    <div class="container-xl top">
      <div class="computer">
        <img :src="`${pageData.banner_image_en}?x-oss-process=style/style`" alt="" />
      </div>
      <div class="move">
        <img :src="`${pageData.mob_banner_image_en}?x-oss-process=style/style`" alt="" />
      </div>
    </div>
    <div class="container-xl Invisible">
      <div class="row" v-html="pageData.invisible_content_en"></div>
    </div>
    <div class="container-xl boy">
      <img :src="pageData.invisible_section_banner" alt="" />
    </div>
    <div class="container-xl Compared">
      <img :src="pageData.compare_image_en" alt="" />
    </div>
    <!-- <div class="container-xl">
      <div class="row">
        <div class="col-lg-3"></div>
        <div class="col-lg-6 Suit" v-html="pageData.invisible_aligner_content_en"> </div>
        <div class="col-lg-3"></div>
      </div>
    </div> -->
    <div class="container-xl correction-process">
      <div class="process">
        <router-link :to="`/${pageData.correction_link_en}`">
          {{ pageData.correction_title_en }} <img src="@/img/button icon_4@2x.png" alt="" />
        </router-link>
      </div>
    </div>
    <!-- 底部组件封装 -->
    <Bottomen></Bottomen>
    <ClientIp></ClientIp>
  </div>
</template>
<script>
import Navigationen from "@/components/Navigationen.vue";
import Bottomen from "@/components/Bottomen.vue";
import { getPage } from "@/api/outpatient";
import ClientIp from "@/components/ClientIp.vue";
import axios from '@/plugins/service';

export default {
  async asyncData({ params }) {
    const fetchdata = await fetch(`https://p201.visibleone.io/api/invisible-page`)
      .then(res => res.json())
    return { fetchdata }
  },
  data() {
    return {
      pageData: {},
      webURL: axios.defaults.webURL,
    }
  },
  head() {
    const title = this.fetchdata;
    console.log(title);
    return {
      title: 'Beame Clear Aligners | What are clear aligners?',
      link: [{
        rel: 'canonical',
        href: 'https://beamealigners.com/zh-en/invisible'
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
          content: title.data.meta_title_en
        },
        {
          name: "description",
          content: title.data.meta_description_en,
        },
      ],
    }
  },
  // head: {
  //   title: 'Beame Clear Aligners | What are clear aligners?',
  //   link: [{
  //     rel: 'canonical',
  //     href: 'https://beamealigners.com/zh-en/invisible'
  //   }, {
  //     rel: 'alternate',
  //     href: 'https://beamealigners.com/invisible',
  //     hreflang: 'zh-hk'
  //   }, {
  //     rel: 'alternate',
  //     href: 'https://beamealigners.com/zh-en/invisible',
  //     hreflang: 'zh-en'
  //   }, {
  //     rel: 'alternate',
  //     href: 'https://beamealigners.com/zh-mo/invisible',
  //     hreflang: 'zh-mo'
  //   }, {
  //     rel: 'alternate',
  //     href: 'https://beamealigners.com/invisible',
  //     hreflang: 'x-default'
  //   }
  //   ],
  //   meta: [
  //     {
  //       name: "title",
  //       content: "this.pageData.meta_title_en"
  //     },
  //     {
  //       name: "description",
  //       content:
  //         "Invisible aligners, also known as invisible braces, are a type of orthodontic treatment. The invisible aligners do not have the wires and brackets of traditional metal braces. This makes wearing them more convenient, comfortable and aesthetically-pleasing.",
  //     },
  //   ],
  // },
  components: {
    Navigationen,
    Bottomen,
    ClientIp
  },
  mounted() {
    this.$root.$refs.loading.start();
    this.pageData = this.fetchdata.data
    this.$root.$refs.loading.finish();
  },
};
</script>
<style>
@import '~assets/invisible.css';

.Compared>img {
  width: 70%;
}

.process {
  margin: 0px 0 45px 0;
}

h2,
h3,
h4,
h5,
button,
a {
  font-family: "Omnium-ExtraBold";
}

p,
span,
div {
  font-family: "Comfortaa-Bold";
}

@media all and (max-width: 992px) {
  .invisible-page .Compared>img {
    width: 80%;
  }
}

@media all and (max-width: 570px) {
  .invisible-page .principle>p {
    padding: 0 10%;
  }

  .invisible-page .Compared>img {
    width: 100%;
  }

  .invisible-page .process>a {
    font-size: 12px;
  }

  .invisible-page .process>a>img {
    width: 16px;
  }
}
</style>