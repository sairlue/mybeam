<template>
  <div class="beame_about">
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
    <div class="container-xl shop">
      <h2>{{ pageData.location_title_en }}</h2>
      <van-collapse style="text-align: left" v-for="item in items" :key="item.id" v-model="activeName" accordion>
        <van-collapse-item :title="item.name_en" :name="item.id">
          <div class="deta" v-for="clinic in item.clinics" :key="clinic.id">
            <h3>{{ clinic.shop_name_en }}</h3>
            <img :src="clinic.image" class="clinic-img" alt="">
            <p><img src="../../img/icons@2x1.png" alt="">&nbsp;{{ clinic.phone_en }}</p>
            <p><img src="../../img/button icon@2x1.png" alt="">&nbsp;{{ clinic.start_time_en }}-{{ clinic.end_time_en }}
            </p>
            <p><img src="../../img/button icon_1@2x1.png" alt="">&nbsp;{{ clinic.address_en }}</p>
            <button @click="selectClinic(clinic)">Book Teeth Scan</button>
          </div>
        </van-collapse-item>
      </van-collapse>
    </div>

    <div class="container-xl shine">
      <div class="row" v-html="pageData.be_you_section_content_en">
      </div>
    </div>
    <div class="container-xl">
      <div class="row advantage" v-html="pageData.advantage_content_en">
      </div>
    </div>
    <div class="container-xl live">
      <h2 v-html="pageData.light_shine_title_en"></h2>
      <div class="row Yours" v-html="pageData.light_shine_content_en">
      </div>
    </div>
    <Bottomen></Bottomen>
    <ClientIp></ClientIp>
  </div>
</template>
<script>
import { getAllOutpatientCityInfo } from "@/api/outpatient";

import Navigationen from "@/components/Navigationen.vue";
import Bottomen from "@/components/Bottomen.vue";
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
    // this.items = this.fetchdata.data.data.items;
    // console.log(this.items);
    // console.log(title)
    return {
      title: "Beame Clear Aligners | Our Locations",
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
          content: title.meta_title_en,
        },
        {
          name: "description",
          content: title.meta_description_en,
        },
      ],
    }
  },

  //   title: "Beame Clear Aligners | Our Locations",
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
  //   // meta: [
  //   //   {
  //   //     name: "title",
  //   //     content:
  //   //       "Beame Clear Aligners | Our Locations",
  //   //   },
  //   //   {
  //   //     name: "description",
  //   //     content:
  //   //       "Thinking of a quick teeth scan? Check out our locations.",
  //   //   },
  //   // ],
  // },
  components: {
    Navigationen,
    Bottomen,
    ClientIp
  },
  data() {
    return {
      activeName: 1, //默认打开第一个折叠面板
      data: [],
      items: [],
      pageData: [],
    };
  },
  mounted() {
    this.$root.$refs.loading.start();
    this.data = this.fetchdata.data.data;
    this.items = this.fetchdata.data.items;
    this.pageData = this.fetchdata.data.page;
    this.$root.$refs.loading.finish();
  },
  methods: {
    //跳转事件
    selectClinic(data) {
      var formData = {
        id: data.id,
        name: data.shop_name_en,
        phone: data.phone_en,
        img: data.image,
        BH: data.start_time_en + '-' + data.end_time_en,
        address: data.address_en,
        city: data.city_en
      };

      localStorage.setItem("city", JSON.stringify(formData));
      this.$router.push("/zh-en/clinic");
    },
  },
}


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

.beame_about .Blooming>p {
  padding: 0 20%;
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
  font-family: "Omnium-ExtraBold";
}

.beame_about p,
.beame_about span,
.beame_about div {
  font-family: "Comfortaa-Bold";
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

  .beame_about .Blooming>p {
    padding: 0 10%;
  }
}
</style>