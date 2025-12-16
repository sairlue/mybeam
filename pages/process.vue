<template>
  <div class="process-page">

    <!-- 导航组件封装 -->
    <Navigation></Navigation>
    <div class="container-xl top">
      <img class="img-pc" :src="`${pageData.banner_image_tc}?x-oss-process=style/style`" :alt="`${pageData.title_tc}`" />
      <img class="img-move" style="width: 97%;" :src="`${pageData.mob_banner_image_tc}?x-oss-process=style/style`"
        :alt="`${pageData.title_tc}`" />
    </div>
    <div class="container-xl move">
      <div class="row travel">
        <h2 class="col-lg-4">星際旅行</h2>
        <img class="col-lg-4" src="../img/星星.png" alt="" />
      </div>
      <div class="row">

        <div class="col-lg-4" v-for="process in processes" :key="process.id">
          <div class="step-data">
            <img :src="`${process.image}`" :alt="`${process.title_tc}`" />
            <img :src="`${process.step_image}`" :alt="`${process.title_tc}`" />
            <h3>{{ process.title_tc }}</h3>
            <div v-html="process.description_tc"></div>
            <router-link :to="`${process.btn_link_tc}`">
              {{ process.btn_text_tc }} <img src="../img/button icon_3@2x.png" :alt="`${process.title_tc}`" />
            </router-link>
          </div>
        </div>

        <!-- <div class="col-lg-4">
          <div class="step-data">
            <img src="../img/Frame5012.png" alt="" />
            <img src="../img/steps2.png" alt="" />
            <h3>3D 牙齒掃描</h3>
            <p>5-10 分鐘智能檢查口腔實時狀況，並模擬矯正效果預覽。</p>
            <router-link to="/"
              >掃描詳情 <img src="../img/button icon_3@2x.png" alt=""
            /></router-link>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="step-data">
            <img src="../img/Frame65012.png" alt="" />
            <img src="../img/steps3.png" alt="" />
            <h3>持牌牙醫定制療程</h3>
            <p>
              由臨床經驗豐富的牙醫評估你的牙齒圖像，根據你的3D牙齒掃描數據判斷你是否適合進行隱形矯正，並為你設計專屬方案。
            </p>
            <router-link to="/"
              >立即預約 <img src="../img/button icon_3@2x.png" alt=""
            /></router-link>
          </div>
        </div> -->
      </div>
      <!-- <div class="row">
        <div class="col-lg-4">
          <div class="step-data">
            <img src="../img/Frame4650122.png" alt="" />
            <img src="../img/steps4.png" alt="" />
            <h3>定制隱形牙套</h3>
            <p>
              根據療程方案與掃描數據，我們將為你訂造一系列隱形牙套並送到府上，你只需安坐家中便能輕鬆開啟旅程！
            </p>
            <router-link to="/"
              >be@me 隱形牙套 <img src="../img/button icon_3@2x.png" alt=""
            /></router-link>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="step-data">
            <img src="../img/Fram650132.png" alt="" />
            <img src="../img/steps5.png" alt="" />
            <h3>佩戴牙套</h3>
            <p>
              每個牙套需要佩戴約 300
              小時，我们的矯正專科牙醫將遠程跟進你的矯正全過程，同時包括牙套免費維護。
            </p>
            <router-link to="/"
              >療程日誌 <img src="../img/button icon_3@2x.png" alt=""
            /></router-link>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="step-data">
            <img src="../img/Fr65014x.png" alt="" />
            <img src="../img/steps6.png" alt="" />
            <h3>保持你的光芒</h3>
            <p>
              治療結束後記得佩戴保持器，避免效果反彈。在一般情況下，完成矯正後的半年內需
              24 小時佩戴，其後的一年半時間可選擇在晚上佩戴。
            </p>
            <router-link to="/"
              >be@me 保持器 <img src="../img/button icon_3@2x.png" alt=""
            /></router-link>
          </div>
        </div>
      </div> -->
    </div>
    <div class="container-xl pc">
      <div class="waist-you3">
        <div>星際旅行</div>
        <img src="../img/星星.png" alt="" />
        <div class="waist2">
          <button @click="Prev()"><img src="../img/左3.png" alt="" /></button>
          <button @click="Next()"><img src="../img/右3.png" alt="" /></button>
        </div>
      </div>
      <div class="center">
        <el-carousel :autoplay="false" type="card" height="600px" ref="carousel1" indicator-position="none">

          <el-carousel-item v-for="process in processes" :key="process.id">
            <div class="light2-3">
              <div class="record1-0">
                <img :src="`${process.image}`" :alt="`${process.title_tc}`" />
              </div>
              <div class="record1"><img :src="`${process.step_image}`" :alt="`${process.title_tc}`" /></div>
              <div class="record1-1">
                <h4>{{ process.title_tc }}</h4>
              </div>
              <div class="record1-2" v-html="process.description_tc"></div>
              <router-link :to="`${process.btn_link_tc}`">
                {{ process.btn_text_tc }} <img src="../img/jinan1.png" alt="" />
              </router-link>
            </div>
          </el-carousel-item>

          <!-- <el-carousel-item>
            <div class="light2-3">
              <div class="record1-0">
                <img src="../img/Frame5012.png" alt="" />
              </div>
              <div class="record1"><img src="../img/steps2.png" alt="" /></div>
              <div class="record1-1">
                <h4>3D口腔掃描</h4>
              </div>
              <div class="record1-2">
                <p>
                  5-10分鐘數位化檢測口腔實時狀況，<br />提前獲知矯正前後對比圖。
                </p>
              </div>
              <router-link to="/about"
                >掃描詳情 <img src="../img/jinan1.png" alt=""
              /></router-link>
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="light2-3">
              <div class="record1-0">
                <img src="../img/Frame65012.png" alt="" />
              </div>
              <div class="record1"><img src="../img/steps3.png" alt="" /></div>
              <div class="record1-1">
                <h4>專業定制矯正方案</h4>
              </div>
              <div class="record1-2">
                <p>
                  臨床豐富的認證醫生會評估你的牙齒圖<br />像，根據你的3D口腔數據為你設計矯正方案。
                </p>
              </div>
              <router-link to="/about"
                >立即預約 <img src="../img/jinan1.png" alt=""
              /></router-link >
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="light2-3">
              <div class="record1-0">
                <img src="../img/Frame4650122.png" alt="" />
              </div>
              <div class="record1"><img src="../img/steps4.png" alt="" /></div>
              <div class="record1-1">
                <h4>定制隱形牙套</h4>
              </div>
              <div class="record1-2">
                <p>
                  根據矯正方案與3D數據，我們會將為你定制<br />一套隱形牙套，並快遞到你手中！
                </p>
              </div>
              <router-link to="/about"
                >be@me牙套 <img src="../img/jinan1.png" alt=""
              /></router-link>
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="light2-3">
              <div class="record1-0">
                <img src="../img/Fram650132.png" alt="" />
              </div>
              <div class="record1"><img src="../img/steps5.png" alt="" /></div>
              <div class="record1-1">
                <h4>穿戴牙套</h4>
              </div>
              <div class="record1-2">
                <p>
                  每個牙套需要佩戴約15天，我們的<br />
                  專科醫師將會線上跟進你的矯正全過<br />
                  程，包括牙套免費保修哦！
                </p>
              </div>
              <router-link to="/about"
                >穿戴小程式 <img src="../img/jinan1.png" alt=""
              /></router-link>
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="light2-3">
              <div class="record1-0">
                <img src="../img/Fr65014x.png" alt="" />
              </div>
              <div class="record1"><img src="../img/steps6.png" alt="" /></div>
              <div class="record1-1">
                <h4>後續保持</h4>
              </div>
              <div class="record1-2">
                <p>
                  佩戴保持器，避免效果反彈。通常情况下，<br />
                  矯正完成後的半年內需要24小時佩戴，半年<br />
                  後可選擇晚上佩戴，堅持一年半左右時間。
                </p>
              </div>
              <router-link to="/about"
                >be@me 保持器 <img src="../img/jinan1.png" alt=""
              /></router-link>
            </div>
          </el-carousel-item> -->
        </el-carousel>
      </div>
    </div>
    <div class="container-xl interstellar">
      <router-link :to="`/${pageData.journey_btn_link_tc}`"><button>{{ pageData.journey_btn_tc }}</button></router-link>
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
    const fetchdata = await fetch(`https://p201.visibleone.io/api/process-page`)
      .then(res => res.json())
    return { fetchdata }
  },
  head() {
    const title = this.fetchdata;
    return {
      title: 'Beame Clear Aligners - 香港隱形牙套 | 牙齒矯正過程',
      link: [{
        rel: 'canonical',
        href: 'https://beamealigners.com/process'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/process',
        hreflang: 'zh-hk'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-en/process',
        hreflang: 'zh-en'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-mo/process',
        hreflang: 'zh-mo'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/process',
        hreflang: 'x-default'
      }
      ],
      meta: [
        {
          name: 'title',
          content: title.data.page.meta_title_tc,
        },
        {
          name: "description",
          content: title.data.page.meta_description_tc,
        },
      ],
    }
  },
  head: {
    title: 'Beame Clear Aligners - 香港隱形牙套 | 牙齒矯正過程',
    link: [{
      rel: 'canonical',
      href: 'https://beamealigners.com/process'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/process',
      hreflang: 'zh-hk'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/zh-en/process',
      hreflang: 'zh-en'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/zh-mo/process',
      hreflang: 'zh-mo'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/process',
      hreflang: 'x-default'
    }
    ],
    meta: [
      {
        name: "title",
        content:
          "Beame Clear Aligners - 香港隱形牙套 | 牙齒矯正過程",
      },
      {
        name: "description",
        content:
          "想知道詳細矯正過程？聯絡be@me專業團隊，為你提供詳細解釋。",
      },
    ],
  },

  components: {
    Navigation,
    Bottom,
    ClientIp
  },
  data() {
    return {
      pageData: {},
      processes: [],
      webURL: axios.defaults.webURL,
      // replace: 1,
      // windowWidth: document.documentElement.clientWidth, //实时屏幕宽度
    };
  },
  // <!--在watch中监听实时宽--> 替换内容
  // watch: {
  //   windowWidth(val) {
  //     let that = this;
  //     // console.log("实时屏幕宽度：", val);
  //     if (val < 992) {
  //       this.replace = 2;
  //     } else {
  //       this.replace = 1;
  //     }
  //   },
  // },

  mounted() {
    this.$root.$refs.loading.start();
    this.processes = this.fetchdata.data.processes;
    this.pageData = this.fetchdata.data.page
    this.$root.$refs.loading.finish();
    // var that = this;
    // <!--把window.onresize事件挂在到mounted函数上-->
    // window.onresize = () => {
    //   return (() => {
    //     window.fullHeight = document.documentElement.clientHeight;
    //     window.fullWidth = document.documentElement.clientWidth;
    //     that.windowWidth = window.fullWidth; // 宽
    //   })();
    // };
    // //判断是否手机登录
    // if (this._isMobile()) {
    //   this.replace = 2;
    // } else {
    //   this.replace = 1;
    // }
  },
  methods: {
    // _isMobile() {
    //   let flag = navigator.userAgent.match(
    //     /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i
    //   );
    //   return flag;
    // },
    //点击滑动方法
    Prev: function (event) {
      this.$refs.carousel1.prev();
    },
    Next: function (event) {
      this.$refs.carousel1.next();
    },
  },
};
</script>

<style>
@import '~assets/process.css';

/* pc端样式 */
.process-page .light2-3 {
  height: 470px;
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

@media all and (max-width: 570px) {
  .process-page .top>img {
    margin-top: 42px;
  }

  .process-page .step-data {
    width: 80%;
  }
}
</style>