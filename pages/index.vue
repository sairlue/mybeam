<template>
  <div class="home-page">
    <div @click="jump" class="container-xl fixed-top discount">
      <h2>be@me 隱形牙套限時優惠: $14,980 送 $4,385 美白牙齒套裝 (限量 50 套)</h2>
      <router-link to="/about">
        <span>立即體驗限時優惠<img src="../img/arrow.png" alt=""/></span
        ></router-link>
    </div>
    <!-- 导航组件封装 -->
    <Navigation style="top: 40px"></Navigation>
    <div class="container-xl top">
      <div class="row">

        <div class="col-lg-6 advertise">
          <div v-html="pageData.banner_description_tc"></div>
          
          <router-link :to="`/${pageData.banner_btn_link_tc}`">
            <button>{{ pageData.banner_btn_text_tc }}</button>
          </router-link>
        </div>
        <div class="col-lg-6 tu">
          <img
              :src="`${pageData.banner_image}?x-oss-process=style/style`"
              alt="My Beame"
          />
        </div>

      </div>
    </div>
    <div class="container-xl scanning">
      <div class="row">
        <div class="col-lg-3"></div>
        <div class="col-lg-3 free">
          <div v-html="pageData.limited_section_content_tc"></div>
          
          <router-link :to="`/${pageData.limited_btn_link_tc}`">
            <button>{{pageData.limited_btn_tc}}</button>
          </router-link>
        </div>
        <div class="col-lg-3 more">
          <div v-html="pageData.question_section_content_tc"></div>

          <router-link :to="`/${ pageData.question_link_tc }`">
            <h4>{{ pageData.question_btn_tc }}<img src="../img/button icon_3@2x.png" alt=""/></h4>
          </router-link>
        </div>
        <div class="col-lg-3"></div>
      </div>
    </div>
    
    <div class="container-xl shine">
      <div class="row" v-html="pageData.be_you_section_content_tc"></div>
    </div>

    <div class="container-xl step">
      <div class="row" v-html="pageData.intergalactic_content_tc"></div>
      <div class="waist">
          <a :href="`/${pageData.intergalactic_link_tc}`">
            <button
                style="font-family: 'Comfortaa-Bold', 'GenSenMaruGothicTW-Bold'"
            >
              {{ pageData.intergalactic_btn_tc }}
            </button>
          </a>
        </div>
    </div>
    <div class="container-xl">
      <div class="seeing">
        <div class="stars" v-html="pageData.discover_content_tc"></div>
      </div>
      <div class="row">
        <div class="col-lg-12 contrast" style="margin:50px 0;" >
          <img v-for="(gallery, index) in galleries" :key="index" :src="`${gallery}`" alt="Mybeame">
          <!-- <img src="../img/contrast.png" alt="">
          <img src="../img/contrast1.png" alt="">
          <img src="../img/contrast2.png" alt="">
          <img src="../img/contrast3.png" alt="">
          <img src="../img/contrast4.png" alt="">
          <img src="../img/contrast5.png" alt="">
          <img src="../img/contrast6.png" alt="">
          <img src="../img/contrast7.png" alt="">
          <img src="../img/contrast8.png" alt="">
          <img src="../img/contrast9.png" alt="">
          <img src="../img/contrast10.png" alt="">
          <img src="../img/contrast11.png" alt="">
          <img src="../img/contrast12.png" alt="">
          <img src="../img/contrast13.png" alt="">
          <img src="../img/contrast14.png" alt=""> -->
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
                <img :src="result.before_image" :alt="result.title_tc"/>
                <img :src="result.after_image" :alt="result.title_tc"/>
              </div>
              <div class="light-span">
                <span>@{{result.customer_name}}</span>
              </div>
              <div class="light-button">
                <button v-for="tag in result.tags.tc_tags" :key="tag">{{tag}}</button>
              </div>
              <h3>{{result.title_tc}}</h3>
              <p>
                {{result.short_description_tc}}
              </p>
            </div>
          </el-carousel-item>
          
        </el-carousel>
      </div>
    </div>
    <div class="container-xl payment-section">
      <div class="row">
        <div class="col-lg-6 chart">
          <img :src="`${pageData.payment_image}?x-oss-process=style/style`" :alt="`${pageData.title_tc}`"/>
        </div>
        <div class="col-lg-6 payment">
          <div v-html="pageData.payment_content_tc"></div>
          
          <a>
            <span @click="SelectPayType('One')"
              :class="price == 'One' ? '' : 'fengqi'" style="cursor: pointer">{{pageData.one_time_payment_tc}}</span>
            <span style="color: #00e467"> 推薦 </span>&nbsp;
          </a>
          <span style="color: darkgrey; cursor: pointer">
            <a
                @click="SelectPayType('SixMonth')"
                :class="price == 'SixMonth' ? '' : 'fengqi'"
            >{{pageData.six_month_payment_tc}} </a
            >&nbsp;|&nbsp;
            <a
                @click="SelectPayType('OneYear')"
                :class="price == 'OneYear' ? '' : 'fengqi'"
            >{{pageData.twelve_month_payment_tc}}</a>
            &nbsp;|&nbsp;
          </span>
          <h3>${{ payType[price].price }}</h3>
          <van-divider/>

          <div v-html="pageData.payment_second_content_tc"></div>
          
        </div>
      </div>
    </div>
    <div class="container-xl">
      <div class="row problem">
        <img src="../img/Frame_3@2x.png" alt=""/>
        <h2>常見問題</h2>

        <van-collapse
            style="text-align: left; margin-top: 30px; padding: 0 10px"
            v-model="activeName"
            accordion >
          <van-collapse-item v-for="faq in faqs" :key="faq.id" :title="`${faq.home_question_tc}`" :name="`${faq.id}`" >
            <div class="data" style="margin-bottom: 10px" v-html="faq.home_answer_tc"></div>
          </van-collapse-item>
        </van-collapse>
        <div class="other">
          <router-link to="/problem"
          >更多問題<img src="../img/button icon_3@2x.png" alt=""
          /></router-link>
        </div>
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
  head: {
    title: "Beame Clear Aligners - 隱形牙套牙箍 只需 $14,520 - 德國TUV驗證",
    link: [
      {
        rel: "canonical",
        href: "https://beamealigners.com",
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
          "Beame Clear Aligners - 隱形牙套牙箍 只需 $14,520 - 德國TUV驗證",
      },
      {
        name: "description",
        content:
          "Beame擁有香港專業醫療團隊設計的隱形牙套矯正方案，為你提供最佳牙齒矯正服務，製作最適合你的透明牙套。",
      },
    ],
  },
  components: {
    Navigation,
    Bottom,
    ClientIp,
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
    getPage('home-page').then((res) => {
      console.log(res);
      if(res.code == 200) {
        this.$root.$refs.loading.finish();
        this.pageData = res.data.page;
        this.results = res.data.results;
        this.faqs = res.data.faqs;
        this.galleries = res.data.galleries;
        this.payType = {
          One: { price: this.pageData.one_time_price_tc, coupon: "2000" },
          SixMonth: { price: this.pageData.six_month_price_tc, coupon: "1000" },
          OneYear: { price: this.pageData.twelve_month_price_tc, coupon: "1000" },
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
      this.$router.push("/about");
    },
  },
};
// const newLocal = "\u0063\u006f\u006c\u002d\u006c\u0067\u002d\u0036\u0020\u0061\u0064\u0076\u0065\u0072\u0074\u0069\u0073\u0065";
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
  margin-left: 35%;
}

.discount > a {
  margin-top: 8px;
  margin-left: auto;
  padding-right: 2rem;
}

.discount > a > span {
  font-weight: 700;
}

.discount > a > span > img {
  width: auto;
  padding-bottom: 2px;
}

.van-collapse-item {
  border-bottom: 1px solid #00e467;
}

.home-page h1,
.home-page h2,
.home-page h3,
.home-page h4,
.home-page h5,
.home-page button,
.home-page a {
  font-family: "Omnium-ExtraBold", "GenSenMaruGothicTW-Bold";
}

.home-page p,
.home-page span,
.home-page div {
  font-family: "Omnium-ExtraBold", "GenSenMaruGothicTW-Regular";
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
</style>