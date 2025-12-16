<template>
  <div class="home-page-en">

    <div @click="jump" class="container-xl fixed-top discount">
      <h2>be@me clear aligners only $14,980, Invest in yourself</h2>
      <router-link to="/zh-en/about">
        <span
          >Go to special offer copy<img src="@/img/arrow.png" alt="" /></span
      ></router-link>
    </div>
    <!-- 导航组件封装 -->
    <Navigationen style="top: 40px"></Navigationen>
    <div class="container-xl top">
      <div class="row">
        <div class="col-lg-6 advertise">
          <div v-html="pageData.banner_description_en"></div>
          
          <router-link :to="`/zh-en/${pageData.banner_btn_link_en}`">
            <button>{{ pageData.banner_btn_text_en }}</button>
          </router-link>
        </div>
        <div class="col-lg-6 tu">
          <img :src="`${pageData.banner_image}?x-oss-process=style/style`" alt="Beame">
        </div>
      </div>
    </div>
    <div class="container-xl scanning">
      <div class="row">
        <div class="col-lg-3"></div>
        <div class="col-lg-3 free">
          <div v-html="pageData.limited_section_content_en"></div>
          
          <router-link :to="`/zh-en/${pageData.limited_btn_link_en}`"> <button>{{pageData.limited_btn_en}}</button></router-link>
        </div>
        <div class="col-lg-3 more">
          <div v-html="pageData.question_section_content_en"></div>
          
          <router-link :to="`/zh-en/${pageData.question_link_en}`"
            ><h4>{{ pageData.question_btn_en }}<img src="@/img/button icon_3@2x.png" alt="" /></h4
          ></router-link>
        </div>
        <div class="col-lg-3"></div>
      </div>
    </div>
    <div class="container-xl shine">
      <div class="row" v-html="pageData.be_you_section_content_en"></div>
    </div>
    <div class="container-xl step">
      <div class="row" v-html="pageData.intergalactic_content_en"></div>
        
      <div class="waist">
        <router-link :to="`/zh-en/${pageData.intergalactic_link_en}`">
          <button
            style="font-family: 'Comfortaa-Bold', 'GenSenMaruGothicTW-Bold'"
          >
            {{ pageData.intergalactic_btn_en }}
          </button>
        </router-link>
      </div>
    </div>
    <div class="container-xl">
      <div class="seeing">
        <div class="stars" v-html="pageData.discover_content_en"></div>
      </div>
      <div class="row">
        <div class="col-lg-12 contrast" style="margin:50px 0;" >
          <img v-for="(gallery, index) in galleries" :key="index" :src="`${gallery}`" alt="Mybeame">
        </div>
      </div>
      <div class="carousel" @touchend="touchend">
        <el-carousel
          :autoplay="false"
          type="card"
          height="600px"
          ref="carousel1"
          indicator-position="outside"
          arrow="never"
        >
          <el-carousel-item v-for="result in results" :key="result.id">
            <div class="light">
              <div class="light-img">
                <img :src="result.before_image" :alt="result.title_en"/>
                <img :src="result.after_image" :alt="result.title_en"/>
              </div>
              <div class="light-span">
                <span>@{{result.customer_name}}</span>
              </div>
              <div class="light-button">
                <button v-for="tag in result.tags.en_tags" :key="tag">{{tag}}</button>
              </div>
              <h3>{{result.title_en}}</h3>
              <p>
                {{result.short_description_en}}
              </p>
            </div>
          </el-carousel-item>
          
        </el-carousel>
      </div>
    </div>
    <div class="container-xl payment-section">
      <div class="row">
        <div class="col-lg-6 chart">
          <img :src="`${pageData.payment_image}?x-oss-process=style/style`" :alt="`${pageData.title_en}`"/>
        </div>
        <div class="col-lg-6 payment">
          <div v-html="pageData.payment_content_en"></div>

          <a>
            <span @click="SelectPayType('One')"
            :class="price == 'One' ? '' : 'fengqi'" style="cursor: pointer">{{pageData.one_time_payment_en}}</span>&nbsp;
            <span style="color: #00e467"> Recommended </span>&nbsp;
          </a>
          <span style="color: darkgrey; cursor: pointer">
            <a
              @click="SelectPayType('SixMonth')"
              :class="price == 'SixMonth' ? '' : 'fengqi'"
              >{{pageData.six_month_payment_en}} </a
            >&nbsp;|&nbsp;
            <a
              @click="SelectPayType('OneYear')"
              :class="price == 'OneYear' ? '' : 'fengqi'"
              >{{pageData.twelve_month_payment_en}}</a
            >
            &nbsp;|&nbsp;
          </span>
          <h3>${{ payType[price].price }}</h3>
          <van-divider />

          <div v-html="pageData.payment_second_content_en"></div>

        </div>
      </div>
    </div>
    <div class="container-xl">
      <div class="row problem">
        <img src="@/img/Frame_3@2x.png" alt="" />
        <h2>Your Concerns, All Cleared</h2>
        <van-collapse
            style="text-align: left; margin-top: 30px; padding: 0 10px"
            v-model="activeName"
            accordion >
          <van-collapse-item v-for="faq in faqs" :key="faq.id" :title="`${faq.home_question_en}`" :name="`${faq.id}`" >
            <div class="data" style="margin-bottom: 10px" v-html="faq.home_answer_en"></div>
          </van-collapse-item>
        </van-collapse>
        <div class="other">
          <router-link to="/zh-en/problem"
            >More questions<img src="@/img/button icon_3@2x.png" alt=""
          /></router-link>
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
import axios from '@/plugins/service';
import ClientIp from "@/components/ClientIp.vue";
import { async } from "q";

export default {
  head: {
    title: "Beame Clear Aligners | Less effort, trackable, results driven",
    link: [
      {
        rel: "canonical",
        href: "https://beamealigners.com/zh-en",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com",
        hreflang: "zh-hk",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-en",
        hreflang: "zh-en",
      },
      // {
      //   rel: "alternate",
      //   href: "https://beamealigners.com/zh-mo",
      //   hreflang: "zh-mo",
      // },
      {
        rel: "alternate",
        href: "https://beamealigners.com",
        hreflang: "x-default",
      },
    ],
    meta: [
      {
        name: "title",
        content:
          "Beame Clear Aligners | Less effort, trackable, results driven",
      },
      {
        name: "description",
        content:
          "Thinking of a brighter smile? Take our 30 sec survey now to see if your teeth is ready for a transformation. Based in Hong Kong, Beame Clear Aligners are TUV certified, safe, trackable and results driven.",
      },
    ],
  },

  components: {
    Navigationen,
    Bottomen,
    ClientIp
  },
  data() {
    return {
      pageData: {},
      webURL : axios.defaults.webURL,
      results: [],
      faqs: [],
      galleries: [],
      activeName: "1", //问题折叠组件
      //分期付款事件
      PostionStyle: "",
      price: "One",
      payType: {
        One: {},
        SixMonth: {},
        OneYear: {},
      },
    };
  },
  mounted() {
    this.$root.$refs.loading.start();
    getPage('home-page').then( async (res) => {
      console.log(res);
      if(res.code == 200) {
        this.$root.$refs.loading.finish();
        this.pageData = await res.data.page;
        this.results = await res.data.results;
        this.faqs = await res.data.faqs;
        this.galleries = await res.data.galleries;
        this.payType = {
          One: { price: this.pageData.one_time_price, coupon: "2000" },
          SixMonth: { price: this.pageData.six_month_price, coupon: "1000" },
          OneYear: { price: this.pageData.twelve_month_price, coupon: "1000" },
        }
      }
    });

  },
  methods: {
    //手指滑动屏幕卡片翻页
    touchend: function (event) {
      this.$refs.carousel1.next();
    },

    //分期付款点击事件
    SelectPayType: function (val) {
      this.price = val;
    },

    jump() {
      this.$router.push("/zh-en/about");
    },
  },
};
</script>
<style>
@import '~assets/index.css';

.discount {
  height: 40px;
  display: flex;
  text-align: center;
  background-color: #00e467;
}
.discount > h2 {
  font-size: 16px;
  margin-top: 12px;
  margin-left: auto;
}
.discount > a {
  margin-top: 8px;
  margin-left: 19%;
  padding-right: 1.5rem;
}
.discount > a > span {
  font-weight: 700;
  font-family: "Omnium-ExtraBold";
}
.discount > a > span > img {
  width: auto;
  padding-bottom: 2px;
}

.van-collapse-item {
  border-bottom: 1px solid #00e467;
}

h1,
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

@media all and (max-width: 1400px) {
  .discount > a {
    display: none;
  }
  .discount > a > span {
    display: none;
  }
  .discount > a > span > img {
    display: none;
  }
  .discount > h2 {
    font-size: 16px;
    margin-top: 12px;
    margin-left: 0;
    margin: auto;
  }
}

@media all and (max-width: 992px) {
  .discount > a {
    display: none;
  }
  .discount > a > span {
    display: none;
  }
  .discount > a > span > img {
    display: none;
  }
  .discount > h2 {
    font-size: 16px;
    margin-top: 12px;
    margin-left: 0;
    margin: auto;
  }
}

@media all and (max-width: 570px) {
  .discount > h2 {
    font-size: 14px;
    margin-top: 12px;
    margin: auto;
    padding: 0 5px;
  }
  .discount > a {
    display: none;
  }
  .discount > a > span {
    display: none;
  }
  .discount > a > span > img {
    display: none;
  }
}
</style>