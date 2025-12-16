<template>
  <div class="beame_test">
    <!-- 导航组件封装 -->
    <Navigation></Navigation>
    <div class="container-xl top" >
      <div class="row">
        <div class="swipea">
        <van-swipe  class="my-swipe"  :loop="false" :autoplay="-1" ref="swipe" :touchable="false"  :show-indicators="false">
         
          <van-swipe-item>
            <div class="data-success">
                <img src="../img/steps2x2.png" alt="" />
                <h3>
                  您好，<br> be@me團隊已對您的牙齒情況做出初步審核！<br />
                  初步判斷結果： <br>
                  您的牙齒情況適宜做be@me隱形矯正。。
                </h3>
                <router-link to="/about"
                  ><button @click="trackga">立即預約免費3D口掃</button></router-link
                ><br />
            </div>
          </van-swipe-item>
        </van-swipe>
        </div>
      </div>
    </div>
    <!-- 底部组件封装 -->
    <Bottom></Bottom>
  </div>
</template>
<script>
import Navigation from "@/components/Navigation.vue";
import Bottom from "@/components/Bottom.vue";
export default {
  head: {
    title: "Beame Clear Aligners - 香港隱形牙套 | 我適合嗎",

    link: [
      {
        rel: "canonical",
        href: "https://beamealigners.com/test",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/test",
        hreflang: "zh-hk",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-en/test",
        hreflang: "zh-en",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-mo/test",
        hreflang: "zh-mo",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/test",
        hreflang: "x-default",
      },
    ],
    meta: [
      {
        name: "Beame Clear Aligners - 香港隱形牙套 | 我適合嗎",
        content:
          "想做牙齒矯正又不知道在哪裡開始？來看看你是否適合進行矯正吧。",
      },
    ],
    script: [
      {
        innerHTML:
          "gtag('event', 'conversion', {'send_to': 'AW-10885346738/kyN6CN7Y_bQDELLrxMYo'});",
      },
    ],
    __dangerouslyDisableSanitizers: ['innerHTML']
  },
  components: {
    Navigation,
  },
  data() {
  },
  mounted() {
    this.$root.$refs.loading.start();
    this.$root.$refs.loading.finish();
  },
  methods: {
    trackga() {
      var callback = function () {
        if (typeof url != "undefined") {
          window.location = url;
        }
        gtag("event", "conversion", {
          send_to: "AW-10885346738/L3cvCMrry7QDELLrxMYo",
          event_callback: callback,
        });
        return false;
      };
    },
  },
};
</script>
<style scoped>
@import '~assets/test.css';

.row {
  background-color: #f9f9f9;
}

.data >>> .el-input__inner {
  width: 40%;
  height: 48px;
  margin-bottom: 20px;
  background: #ffffff;
  border: 2px solid #00e467;
  border-radius: 8px;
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

@media (max-width: 770px){ 
  .data >>> .el-input__inner {
    width: 50%;
    margin-bottom: 30px;
  }
}

@media all and (max-width: 560px) {
  .beame_test .Why > button {
    font-size: 14px;
  }

  .data >>> .el-input__inner {
    width: 80%;
    margin-bottom: 20px;
    height: 40px;
  }
}
</style>
