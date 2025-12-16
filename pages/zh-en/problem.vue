<template>
  <div class="beame_problem">
    <!-- 导航组件封装 -->
    <Navigationen></Navigationen>
    <div class="container-xl top">
      <div class="computer">
        <img :src="pageData.banner_image_en" alt="" />
      </div>
      <div class="move">
        <img :src="pageData.mob_banner_image_en" alt="" />
      </div>
    </div>
    <div class="container-xl Problem">
      <section v-for="item in items" :key="item.id">
        <h2>{{ item.category_en }}</h2>
        <van-collapse v-for="faq in item.faqs" :key="faq.id" style="text-align: left" v-model="activeName" accordion>
          <van-collapse-item :title="faq.question_en" v-if="faq.status" :name="faq.id">
            <div class="data">
              {{ faq.answer_en }}
            </div>
            <router-link class="content" to="/zh-en/about">Book now <img src="@/img/button icon_3@2x.png"
                alt="" /></router-link>
          </van-collapse-item>
        </van-collapse>
      </section>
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
    const fetchdata = await fetch(`https://p201.visibleone.io/api/problem-page`)
      .then(res => res.json())
    return { fetchdata }
  },
  head() {
    const title = this.fetchdata.data.page;
    // this.items = this.fetchdata.data.data.items;
    // console.log(this.items);
    // console.log(title)
    return {
      title: 'Beame Clear Aligners | Frequently Asked Questions',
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
      activeName: 1, //默认打开第一个折叠面板
      data: [],
      page: [],
      pageData: {}
    };
  },
  mounted() {
    this.$root.$refs.loading.start();
    console.log(this.fetchdata);
    this.items = this.fetchdata.data.items ? this.fetchdata.data.items : [];
    console.log(this.items);
    this.pageData = this.fetchdata.data.page;
    this.$root.$refs.loading.finish();
  }
}

</script>
<style scoped>
@import '~assets/problem.css';

.content {
  font-size: 18px;
}

.van-collapse-item>>>.van-cell {
  font-size: 19px !important;
  font-weight: 700;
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