<template>
  <div class="beame_results">

    <!-- 导航组件封装 -->
    <Navigationen></Navigationen>
    <div class="container-xl top">
      <div class="computer">
        <img :src="page.banner_image_en" alt="" />
      </div>
      <div class="move">
        <img :src="page.mob_banner_image_en" alt="" />
      </div>
    </div>
    <div class="container-xl">
      <div class="light" v-html="page.discover_description_en">
      </div>
    </div>
    <div class="container-xl">
      <div class="row">
        <div class="col-lg-4" v-for="item in items" :key="item.id">
          <div class="case">
            <div class="around">
              <span>Before</span><span>After</span>
            </div>
            <div class="light-img">
              <img :src="item.before_image" alt="" />
              <img :src="item.after_image" alt="" />
            </div>
            <div class="light-button">
              <h3 style="font-family: 'Omnium-Bold'">@{{ item.customer_name }}</h3>
              <button v-for="tag in item.tags.en_tags" :key="tag.id">{{ tag }}</button>
            </div>
            <div class="light-data">
              <h3>{{ item.title_en }}</h3>
              <p>
                {{ item.short_description_en }}
              </p>
            </div>
          </div>
        </div>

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
import axios from "axios";
export default {
  async asyncData({ params }) {
    const fetchdata = await fetch(`https://p201.visibleone.io/api/result-page`)
      .then(res => res.json())
    return { fetchdata }
  },
  head() {
    const title = this.fetchdata.data.page;
    return {
      title: 'Beame Clear Aligners | Results',
      link: [{
        rel: 'canonical',
        href: 'https://beamealigners.com/zh-en/results'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/results',
        hreflang: 'zh-hk'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-en/results',
        hreflang: 'zh-en'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-mo/results',
        hreflang: 'zh-mo'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/results',
        hreflang: 'x-default'
      }
      ],
      meta: [
        {
          // hid: 'title',
          name: 'title',
          content: title.meta_title_en,
        },
        {
          name: "description",
          content: title.meta_description_en,
        },
      ],
    }
  },

  components: {
    Navigationen,
    Bottomen,
    ClientIp
  },
  data() {
    return {
      activeName: "1",
      pageData: {},
      page: {},
      items: [],
      webURL: axios.defaults.webURL,
    };
  },
  created() {
    axios.get('https://p201.visibleone.io/api/result-page').then(
      response => {
        this.data = response.data.data;
        this.items = response.data.data.items;
        this.page = response.data.data.page;
      }
    )
  },
  mounted() {
    this.$root.$refs.loading.start();
    this.data = this.fetchdata.data.data;
    this.items = this.fetchdata.data.items;
    this.pageData = this.fetchdata.data.page;
    this.$root.$refs.loading.finish();
  },
};
</script>
<style>
@import '~assets/results.css';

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

@media all and (max-width: 560px) {
  .beame_results .light h2 {
    font-size: 28px;
  }
}
</style>