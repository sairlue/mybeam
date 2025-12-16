<template>
  <div class="beame_about">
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
    <div class="container-xl shop">
      <h2>{{ pageData.location_title_tc }}</h2>
      <van-collapse aria-expanded="true" style="text-align: left" v-for="item in items" :key="item.id"
        v-model="activeName" accordion ref="open_me">
        <van-collapse-item :title="item.name_tc" :name="item.id">
          <div class="deta" v-for="clinic in item.clinics" :key="clinic.id">
            <h3>{{ clinic.shop_name_cn }}</h3>
            <img :src="clinic.image" class="clinic-img" alt="">
            <p><img src="../img/icons@2x1.png" alt="">&nbsp;{{ clinic.phone_cn }}</p>
            <p><img src="../img/button icon@2x1.png" alt="">&nbsp;{{ clinic.start_time_cn }}-{{ clinic.end_time_cn }}</p>
            <p><img src="../img/button icon_1@2x1.png" alt="">&nbsp;{{ clinic.address_cn }}</p>
            <button @click="selectClinic(clinic)">預約牙齒掃描</button>
          </div>
        </van-collapse-item>
      </van-collapse>
    </div>

    <div class="container-xl shine">
      <div class="row" v-html="pageData.be_you_section_content_tc">
      </div>
    </div>
    <div class="container-xl">
      <div class="row advantage" v-html="pageData.advantage_content_tc">
      </div>
    </div>
    <div class="container-xl live">
      <h2 v-html="pageData.light_shine_title_tc"></h2>
      <div class="row Yours" v-html="pageData.light_shine_content_tc">
      </div>
    </div>
    <Bottom></Bottom>
    <ClientIp></ClientIp>
  </div>
</template>
<script>
import { getAllOutpatientCityInfo } from "@/api/outpatient";

import Navigation from "@/components/Navigation.vue";
import Bottom from "@/components/Bottom.vue";
import { getPage } from "@/api/outpatient";
import axios from "axios";
import ClientIp from "@/components/ClientIp.vue";
export default {
  async asyncData({ params }) {
    const fetchdata = await fetch(`https://p201.visibleone.io/api/about-page`)
      .then(res => res.json())
    return { fetchdata }
  },
  head() {
    const title = this.fetchdata.data.page;
    // console.log(title)
    return {
      title: 'Beame Clear Aligners - 香港隱形牙套 | 門市地點',
      link: [
        {
          rel: "canonical",
          href: "https://beamealigners.com/about",
        },
        {
          rel: "alternate",
          href: "https://beamealigners.com/about",
          hreflang: "zh-hk",
        },
        {
          rel: "alternate",
          href: "https://beamealigners.com/zh-en/about",
          hreflang: "zh-en",
        },
        {
          rel: "alternate",
          href: "https://beamealigners.com/zh-mo/about",
          hreflang: "zh-mo",
        },
        {
          rel: "alternate",
          href: "https://beamealigners.com/about",
          hreflang: "x-default",
        },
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
  // head: {
  //   title: 'Beame Clear Aligners - 香港隱形牙套 | 門市地點',
  //   link: [
  //     {
  //       rel: "canonical",
  //       href: "https://beamealigners.com/about",
  //     },
  //     {
  //       rel: "alternate",
  //       href: "https://beamealigners.com/about",
  //       hreflang: "zh-hk",
  //     },
  //     {
  //       rel: "alternate",
  //       href: "https://beamealigners.com/zh-en/about",
  //       hreflang: "zh-en",
  //     },
  //     {
  //       rel: "alternate",
  //       href: "https://beamealigners.com/zh-mo/about",
  //       hreflang: "zh-mo",
  //     },
  //     {
  //       rel: "alternate",
  //       href: "https://beamealigners.com/about",
  //       hreflang: "x-default",
  //     },
  //   ],
  //   meta: [
  //     {
  //       name: "title",
  //       content:
  //         "Beame Clear Aligners - 香港隱形牙套 | 門市地點",
  //     },
  //     {
  //       name: "description",
  //       content:
  //         "Beame總有間門市在你附近，快與我們預約左個3D Scan啦。",
  //     },
  //   ],
  // },
  components: {
    Navigation,
    Bottom,
    ClientIp
  },
  data() {
    return {
      activeName: 1, //默认打开第一个折叠面板
      data: [],
      items: [],
      pageData: {},
      webURL: axios.defaults.webURL,
    };
  },
  mounted() {
    // this.$root.$refs.loading.start();
    // axios.get('https://p201.visibleone.io/api/about-page').then(
    //   response => {

    //     this.$root.$refs.loading.finish();

    //     this.data = response.data.data;
    //     this.items = response.data.data.items;
    //     this.pageData = response.data.data.page;

    //   }
    // )
    this.data = this.fetchdata.data.data;
    this.items = this.fetchdata.data.items;
    this.pageData = this.fetchdata.data.page;
  },
  methods: {
    //跳转事件
    selectClinic(data) {

      var formData = {
        id: data.id,
        name: data.shop_name_cn,
        phone: data.phone_cn,
        img: data.image,
        BH: data.start_time_cn + '-' + data.end_time_cn,
        address: data.address_cn,
        city: data.city_cn
      };

      localStorage.setItem("city", JSON.stringify(formData));
      this.$router.push("/clinic");
    },
  },
  // mounted() {
  //   getPage('about-page').then((res) => {
  //     console.log(res)
  //     if(res.code == 200) {
  //       this.data = res.data.data;
  //       this.items = res.data.data.items;
  //       this.pageData = res.data.data.page;
  //     }
  //   });
  // },
};
</script>
<style>
@import '~assets/about.css';

.deta {
  color: #323e48;
  width: 50%;
  float: left;
}

.beame_about .deta .clinic-img {
  margin-bottom: 10px;
  border-radius: 5px;
}

.beame_about .van-cell__title {
  font-size: 25px;
  font-weight: 700;
}

.deta button {
  width: 30%;
  padding: 8px 0;
  border: 0;
  color: #323e48;
  font-weight: 700;
  font-size: 16px;
  background: linear-gradient(90deg, #36ff94, #00e467);
  border-radius: 20px;
  margin-bottom: 20px;
}

.beame_about .Blooming>h2 {
  font-size: 38px;
  margin-top: 50px;
}

.beame_about .Blooming>img {
  width: 20%;
}

.beame_about .Blooming>a>h4 {
  cursor: pointer;
  font-size: 21px;
}

.beame_about .team>p {
  padding: 0 10%;
}

.beame_about .Yours {
  padding: 50px 0 200px 0;
}

.beame_about h2,
.beame_about h3,
.beame_about h4,
.beame_about h5,
.beame_about button,
.beame_about a {
  font-family: "GenSenMaruGothicTW-Bold";
}

.beame_about p,
.beame_about span,
.beame_about div {
  font-family: "GenSenMaruGothicTW-Regular";
}

@media all and (max-width: 570px) {
  .beame_about .lasting>p {
    padding: 0 5%;
  }

  .beame_about .Blooming>h2 {
    font-size: 27px;
    margin-top: 0px;
  }

  .beame_about .Blooming>a>h4 {
    font-size: 19px;
    margin-bottom: 15px;
  }
}
</style>