<template>
  <div class="beame_problem">
    <!-- 导航组件封装 -->
    <Navigation></Navigation>
    <div class="container-xl top">
      <div class="computer">
        <img :src="pageData.banner_image_tc" alt="" />
      </div>
      <div class="move">
        <img :src="pageData.mob_banner_image_tc" alt="" />
      </div>
    </div>
    <div class="container-xl Problem">
      <section v-for="item in items" :key="item.id">
        <h2>{{ item.category_tc }}</h2>
        <van-collapse v-for="faq in item.faqs" :key="faq.id" style="text-align: left" v-model="activeName" accordion>
          <van-collapse-item :title="faq.question_tc" :name="faq.id" v-if="faq.status">
            <div class="data">
              {{ faq.answer_tc }}
            </div>
            <router-link class="content" to="/about">立即預約 <img src="../img/button icon_3@2x.png" alt="" /></router-link>
          </van-collapse-item>
        </van-collapse>
      </section>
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
import ClientIp from "@/components/ClientIp.vue";
import axios from "axios";
export default {
  async asyncData({ params }) {
    const fetchdata = await fetch(`https://p201.visibleone.io/api/problem-page`)
      .then(res => res.json())
    return { fetchdata }
  },
  head() {
    const title = this.fetchdata.data.page;
    return {
      link: [{
        rel: 'canonical',
        href: 'https://beamealigners.com/problem'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/problem',
        hreflang: 'zh-hk'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-en/problem',
        hreflang: 'zh-en'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-mo/problem',
        hreflang: 'zh-mo'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/problem',
        hreflang: 'x-default'
      }
      ],
      meta: [
        {
          // hid: 'title',
          name: 'title',
          content: title.meta_title_tc,
        },
        {
          name: "description",
          content: title.meta_description_tc,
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
      activeName: 1,
      pageData: {},
      items: [],
      webURL: axios.defaults.webURL,
    };
  },
  mounted() {
    this.$root.$refs.loading.start();
    this.items = this.fetchdata.data.items;
    this.pageData = this.fetchdata.data.page;
    this.$root.$refs.loading.finish();
  }
};
</script>
<style scoped>
@import '~assets/problem.css';

.van-collapse-item>>>.van-cell {
  font-size: 20px !important;
  font-weight: 700;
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
  .van-collapse-item>>>.van-cell {
    font-size: 19px !important;
  }
}

@media all and (max-width: 560px) {
  .van-collapse-item>>>.van-cell {
    font-size: 17px !important;
  }
}
</style>