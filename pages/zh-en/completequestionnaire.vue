<template>
  <div class="beame_test">

    <!-- 导航组件封装 -->
    <Navigationen></Navigationen>
    <div class="container-xl top" >
      <div class="row">
        <div class="swipea">
        <van-swipe  class="my-swipe"  :loop="false" :autoplay="-1" ref="swipe" :touchable="false"  :show-indicators="false">
          <van-swipe-item>
            <div class="data-success">
                <img src="@/img/steps2x2.png" alt="" />
                <h3>
                  Hey there, Your results from the 30 second be@me<br />
                  preliminary assessment indicates:<br>
                  You are a suitable candidate for our Clear<br>
                  Aligners.
                </h3>
                <router-link to="/zh-en/about"
                  ><button @click="trackga">book now</button></router-link
                ><br />
            </div>
          </van-swipe-item>
        </van-swipe>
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
import { osName } from 'mobile-device-detect';
export default {
  head: {
    title: "Beame Clear Aligners | Am I a fit?",
    link: [
      {
        rel: "canonical",
        href: "https://beamealigners.com/zh-en/test",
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
        name: "Beame Clear Aligners | Am I a fit?",
        content:
          "Wondering if you're teeth is Beame-able? Take our 30 sec survey now to see if your teeth is ready for a transformation.",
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
    Navigationen,
  },
  data() {
    return {}
  },
  mounted() {
    this.$root.$refs.loading.start();
    this.$root.$refs.loading.finish();
  },
  methods: {
    trackga() {
      // let appoint = this.QuestionFive == '4' ? 1 : 0;
      
      // var uresData = {
      //   question_1: this.QuestionOne,
      //   question_2: this.QuestionTwo,
      //   question_3: this.QuestionThree,
      //   question_4: this.QuestionFour,
      //   question_5: this.QuestionFive,
      //   appointment: appoint,
      //   name: this.name,
      //   phone: this.Phone,
      //   email: this.mail,
      //   fbqEventId: this.fbqEventId,
      //   ip_address: this.clientInfo.query,
      //   location: this.clientInfo.city+', '+this.clientInfo.country,
      //   last_status: 1,
      // };
      // submitQuestionnaire(uresData).then((res) => {});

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
  font-family: "Omnium-ExtraBold";
}

p,
span,
div {
  font-family: "Comfortaa-Bold";
}

@media (max-width: 770px){ 
  .data >>> .el-input__inner {
    width: 50%;
    margin-bottom: 30px;
  }
}

@media all and (max-width: 560px) {
  .beame_test .worry {
    padding: 20px 0;
  }

  .beame_test .worry > h3 {
    margin-bottom: 10px;
  }

  .beame_test .data > p {
    font-size: 12px;
    margin-bottom: 0;
  }
  .beame_test .Why > button {
    font-size: 12px;
  }

  .data >>> .el-input__inner {
    width: 80%;
    margin-bottom: 20px;
    height: 40px;
  }
  
  .beame_test .data-success > h3 {
    margin-bottom: 0;
  }
}
</style>
