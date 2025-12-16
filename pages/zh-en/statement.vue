<template>
  <div class="beame_statement">
    <!-- 导航组件封装 -->
    <Navigationen></Navigationen>
    <div class="container-xl">
      <div class="Privacy">
        <img class="pc" :src="pageData.banner_image_en" alt="" />
        <img class="move" :src="pageData.mob_banner_image_en" alt="" />
      </div>
      <div class="data" v-html="pageData.description_en">
      </div>
    </div>
    <!-- 底部组件封装 -->
    <Bottomen></Bottomen>
  </div>
</template>
<script>
import Navigationen from "@/components/Navigationen.vue";
import Bottomen from "@/components/Bottomen.vue";
import { getPage } from "@/api/outpatient";
import axios from "axios";
export default {
  async asyncData({ params }) {
    const fetchdata = await fetch(`https://p201.visibleone.io/api/statement-page`)
      .then(res => res.json())
    return { fetchdata }
  },
  head() {
    const title = this.fetchdata;
    console.log(title);
    return {
      title: 'Beame Clear Aligners - Privacy Policy',
      link: [{
        rel: 'canonical',
        href: 'https://beamealigners.com/zh-en/statement'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/statement',
        hreflang: 'zh-hk'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-en/statement',
        hreflang: 'zh-en'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-mo/statement',
        hreflang: 'zh-mo'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/statement',
        hreflang: 'x-default'
      }
      ],
      meta: [
        {
          // hid: 'title',
          name: 'title',
          content: title.data.meta_title_en,
        },
        {
          name: "description",
          content: title.data.meta_description_en,
        },
      ],
    }
  },
  components: {
    Navigationen,
    Bottomen,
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
  }
};
</script>
<style>
@import '~assets/statement.css';

.data>h2,
.data>p>span {
  font-family: "GenSenMaruGothicTW-Bold";
}

.data>p {
  font-family: "GenSenMaruGothicTW-Light";
}
</style>