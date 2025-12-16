<template>
  <div class="process-page">

    <!-- 导航组件封装 -->
    <Navigationen></Navigationen>
    <div class="container-xl top">
      <img class="img-pc" :src="`${pageData.banner_image_en}?x-oss-process=style/style`" alt="" />
      <img class="img-move" style="width: 97%;" :src="`${pageData.mob_banner_image_en}?x-oss-process=style/style`"
        alt="" />
    </div>
    <div class="container-xl move">
      <div class="row travel">
        <h2 class="col-lg-4">Intergalactic journey</h2>
        <img class="col-lg-4" src="@/img/星星.png" alt="" />
      </div>
      <div class="row">

        <div class="col-lg-4" v-for="process in processes" :key="process.id">
          <div class="step-data">
            <img :src="`${process.image}`" />
            <img :src="`${process.step_image}`" />
            <h3>{{ process.title_en }}</h3>
            <div v-html="process.descrition_en"></div>
            <router-link :to="`/zh-en/${process.btn_link_en}`">
              {{ process.btn_text_en }} <img src="@/img/button icon_3@2x.png" />
            </router-link>
          </div>
        </div>

        <!-- <div class="col-lg-4">
          <div class="step-data">
            <img src="@/img/Frame5012.png" alt="" />
            <img src="@/img/steps2.png" alt="" />
            <h3>3D Dental Scan</h3>
            <p>
              AI-powered dental scan only takes 5–10 minutes to assess your
              teeth and simulate the treatment outcome.
            </p>
            <router-link to="/zh-en/about"
              >Scan details <img src="@/img/button icon_3@2x.png" alt=""
            /></router-link>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="step-data">
            <img src="@/img/Frame65012.png" alt="" />
            <img src="@/img/steps3.png" alt="" />
            <h3>Personalized Plan by Dental Professionals</h3>
            <p>
              An experienced licensed orthodontist will evaluate your 3D scan
              and determine whether you are fit for invisible correction and
              customise a treatment plan for you.
            </p>
            <router-link to="/zh-en/about"
              >Book now <img src="@/img/button icon_3@2x.png" alt=""
            /></router-link>
          </div>
        </div> -->
      </div>
      <!-- <div class="row">
        <div class="col-lg-4">
          <div class="step-data">
            <img src="@/img/Frame4650122.png" alt="" />
            <img src="@/img/steps4.png" alt="" />
            <h3>Tailor-made Invisible Aligners</h3>
            <p>
              According to your treatment plan, we will customise a set of
              invisible aligners and mail them to you as soon as possible!
            </p>
            <router-link to="/zh-en/about"
              >be@me invisible aligners
              <img src="@/img/button icon_3@2x.png" alt=""
            /></router-link>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="step-data">
            <img src="@/img/Fram650132.png" alt="" />
            <img src="@/img/steps5.png" alt="" />
            <h3>Wearing Aligners</h3>
            <p>
              Each pair of aligners need to be worn for about 300 hours. Our
              specialists will follow up online during your entire correction
              process, also include a free warranty of your aligners!
            </p>
            <router-link to="/zh-en/about"
              >be@me Tracker <img src="@/img/button icon_3@2x.png" alt=""
            /></router-link>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="step-data">
            <img src="@/img/Fr65014x.png" alt="" />
            <img src="@/img/steps6.png" alt="" />
            <h3>Keep Your Light Shine Bright</h3>
            <p>
              Wear a retainer to keep your beautiful smile in place. Under
              normal circumstances, you should wear it 24 hours a day for six
              months after treatment completion. After six months, you may
              switch to wearing it only at night for a year and a half.
            </p>
            <router-link to="/zh-en/about"
              >be@me retainer <img src="@/img/button icon_3@2x.png" alt=""
            /></router-link>
          </div>
        </div>
      </div> -->
    </div>
    <div class="container-xl pc">
      <div class="waist-you3">
        <div>Intergalactic journey</div>
        <img src="@/img/星星.png" alt="" />
        <div class="waist2">
          <button @click="Prev()"><img src="@/img/左3.png" alt="" /></button>
          <button @click="Next()"><img src="@/img/右3.png" alt="" /></button>
        </div>
      </div>
      <div class="center">
        <el-carousel :autoplay="false" type="card" height="600px" ref="carousel1" indicator-position="none">

          <el-carousel-item v-for="process in processes" :key="process.id">
            <div class="light2-3">
              <div class="record1-0">
                <img :src="`${process.image}`" />
              </div>
              <div class="record1"> <img :src="`${process.step_image}`" /> </div>
              <div class="record1-1">
                <h4>{{ process.title_en }}</h4>
              </div>
              <div class="record1-2" v-html="process.descrition_en"></div>
              <router-link :to="`/zh-en/${process.btn_link_en}`">
                {{ process.btn_text_en }} <img src="@/img/jinan1.png" alt="" />
              </router-link>
            </div>
          </el-carousel-item>

          <!-- <el-carousel-item>
            <div class="light2-3">
              <div class="record1-0">
                <img src="@/img/Frame5012.png" alt="" />
              </div>
              <div class="record1"><img src="@/img/steps2.png" alt="" /></div>
              <div class="record1-1">
                <h4>3D Dental Scan</h4>
              </div>
              <div class="record1-2">
                <p>
                  AI-powered dental scan only takes 5–10 minutes to assess your
                  teeth and simulate the treatment outcome.
                </p>
              </div>
              <router-link to="/zh-en/about"
                >Scan details <img src="@/img/jinan1.png" alt=""
              /></router-link>
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="light2-3">
              <div class="record1-0">
                <img src="@/img/Frame65012.png" alt="" />
              </div>
              <div class="record1"><img src="@/img/steps3.png" alt="" /></div>
              <div class="record1-1">
                <h4>Personalized Plan by Dental Professionals</h4>
              </div>
              <div class="record1-2">
                <p>
                  An experienced licensed orthodontist will evaluate your 3D
                  scan and determine whether you are fit for invisible
                  correction and customise a treatment plan for you.
                </p>
              </div>
              <router-link to="/zh-en/about"
                >Book now <img src="@/img/jinan1.png" alt=""
              /></router-link>
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="light2-3">
              <div class="record1-0">
                <img src="@/img/Frame4650122.png" alt="" />
              </div>
              <div class="record1"><img src="@/img/steps4.png" alt="" /></div>
              <div class="record1-1">
                <h4>Tailor-made Invisible Aligners</h4>
              </div>
              <div class="record1-2">
                <p>
                  According to your treatment plan, we will customise a set of
                  invisible aligners and mail them to you as soon as possible!
                </p>
              </div>
              <router-link to="/zh-en/about"
                >be@me invisible aligners <img src="@/img/jinan1.png" alt=""
              /></router-link>
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="light2-3">
              <div class="record1-0">
                <img src="@/img/Fram650132.png" alt="" />
              </div>
              <div class="record1"><img src="@/img/steps5.png" alt="" /></div>
              <div class="record1-1">
                <h4>Wearing Aligners</h4>
              </div>
              <div class="record1-2">
                <p>
                  Each pair of aligners need to be worn for about 300 hours. Our
                  specialists will follow up online during your entire
                  correction process, also include a free warranty of your
                  aligners!
                </p>
              </div>
              <router-link to="/zh-en/about"
                >be@me Tracker <img src="@/img/jinan1.png" alt=""
              /></router-link>
            </div>
          </el-carousel-item>
          <el-carousel-item>
            <div class="light2-3">
              <div class="record1-0">
                <img src="@/img/Fr65014x.png" alt="" />
              </div>
              <div class="record1"><img src="@/img/steps6.png" alt="" /></div>
              <div class="record1-1">
                <h4>Keep Your Light Shine Bright</h4>
              </div>
              <div class="record1-2">
                <p>
                  Wear a retainer to keep your beautiful smile in place. Under
                  normal circumstances, you should wear it 24 hours a day for
                  six months after treatment completion. After six months, you
                  may switch to wearing it only at night for a year and a half.
                </p>
              </div>
              <router-link to="/zh-en/about"
                >be@me retainer <img src="@/img/jinan1.png" alt=""
              /></router-link>
            </div>
          </el-carousel-item> -->
        </el-carousel>
      </div>
    </div>
    <div class="container-xl interstellar">
      <router-link :to="`${pageData.journey_btn_link_en}`">
        <button>{{ pageData.journey_btn_en }}</button>
      </router-link>
    </div>
    <!-- 底部组件封装 -->
    <Bottomen></Bottomen>
    <ClientIp></ClientIp>
  </div>
</template>
<script>
import Navigationen from "@/components/Navigationen.vue";
import Bottomen from "@/components/Bottomen.vue";
import ClientIp from "@/components/ClientIp.vue";
import { getPage } from "@/api/outpatient";
import axios from '@/plugins/service';
export default {
  async asyncData({ params }) {
    const fetchdata = await fetch(`https://p201.visibleone.io/api/process-page`)
      .then(res => res.json())
    return { fetchdata }
  },
  head() {
    const title = this.fetchdata;
    return {
      title: 'Beame Clear Aligners | The Journey',
      link: [{
        rel: 'canonical',
        href: 'https://beamealigners.com/zh-en/process'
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
          content: title.data.page.meta_title_en,
        },
        {
          name: "description",
          content: title.data.page.meta_description_en,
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
  //     if (val < 760) {
  //       this.replace = 2;
  //     } else {
  //       this.replace = 1;
  //     }
  //   },
  // },

  mounted() {
    // this.$root.$refs.loading.start();
    // getPage('process-page').then((res) => {
    //   console.log(res);
    //   this.$root.$refs.loading.finish();
    //   if (res.code == 200) {
    //     this.pageData = res.data.page;
    //     this.processes = res.data.processes;
    //   }
    // });

    this.$root.$refs.loading.start();
    this.processes = this.fetchdata.data.processes;
    this.pageData = this.fetchdata.data.page
    this.$root.$refs.loading.finish();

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
  height: 500px;
}

.process-page .waist-you3 div:nth-child(1) {
  margin-left: 15px;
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

@media all and (max-width: 1200px) {
  .process-page .el-carousel__item--card {
    width: 40%;
    margin-left: 75px !important;
  }

  .process-page .el-carousel__item--card.is-active {
    margin-left: 90px !important;
  }
}

@media all and (max-width: 570px) {
  .process-page .top>img {
    margin-top: 46px;
  }

  .process-page .step-data {
    width: 90%;
  }
}
</style>