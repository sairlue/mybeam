<template>
  <div class="beame_test">

    <!-- 导航组件封装 -->
    <Navigationen></Navigationen>
    <div class="container-xl top" >
      <div class="row">
        <div class="indicator">
          <div :class="Previous > 1 ? 'Change1' : ''" class="schedule1"><div :class="Previous > 1 ? 'point3' : ''" class="point2"></div></div>
          <div style="width: 9%;" :class="Previous == 2 ? 'Change' : (Previous > 2 ? 'Change3' : '') "  class="schedule"><div :class="Previous == 2 ? 'point1' : (Previous > 2 ? 'point3' : '')" class="point"></div></div>
          <div :class="Previous == 3 ? 'Change' : (Previous > 3 ? 'Change3' : '')" class="schedule"><div :class="Previous == 3 ? 'point1' : (Previous > 3 ? 'point3' : '')" class="point"></div></div>
          <div :class="Previous == 4 ? 'Change' : (Previous > 4 ? 'Change3' : '')" class="schedule"><div :class="Previous == 4 ? 'point1' : (Previous > 4 ? 'point3' : '')" class="point"></div></div>
          <div :class="Previous == 5 ? 'Change' : (Previous > 5 ? 'Change3' : '')" class="schedule"><div :class="Previous == 5 ? 'point1' : (Previous > 5 ? 'point3' : '')" class="point"></div></div>
          <div :class="Previous == 6 ? 'Change' : (Previous > 6 ? 'Change3' : '')" class="schedule"><div :class="Previous == 6 ? 'point1' : (Previous > 6 ? 'point3' : '')" class="point"></div></div>
          <div :class="Previous == 7 ? 'Change' : (Previous > 7 ? 'Change3' : '')" class="schedule"><div :class="Previous == 7 ? 'point1' : (Previous > 7 ? 'point3' : '')" class="point"></div></div>
          <div :class="Previous == 8 ? 'Change' : (Previous > 8 ? 'Change3' : '')" class="schedule"><div :class="Previous == 8 ? 'point1' : (Previous > 8 ? 'point3' : '')" class="point"></div></div>
        </div>
        <div class="swipea">
        <van-swipe  class="my-swipe"  :loop="false" :autoplay="-1" ref="swipe" :touchable="false"  :show-indicators="false">
          <van-swipe-item >
            <div class="assessment-button">
              <img src="@/img/icon2x.png" alt=""><br>
              <h3>welcome to be@me</h3>
              <p>30 second <br> assessment to see if you are suitable!</p>
              <button  class="jump" @click="start()">
                Start now
              </button>
            </div>
          </van-swipe-item>

          <van-swipe-item>
            <div class="Why">
              <h3>What’s your motivation to straighten your teeth?</h3>
              <button @click="one(1)" :class="QuestionOne == '1' ? 'fengqi' : ''">
                I have not been wearing my retainers </button
              ><br />
              <button @click="one(2)" :class="QuestionOne == '2' ? 'fengqi' : ''">
               I want to improve the look of my teeth</button
              ><br />
              <button @click="one(3)" :class="QuestionOne == '3' ? 'fengqi' : ''">
                It’s affected my personal health </button
              ><br />
              <button @click="one(4)" :class="QuestionOne == '4' ? 'fengqi' : ''">
                Want to prepare for an event
              </button>
              <div>
                <button v-if="QuestionOne != ''" class="jump" @click="start()"> Next question   </button>
              </div>

            </div>
          </van-swipe-item>

          <van-swipe-item>
            <div class="whether">
              <h3>Have you ever worn braces?</h3>
              <button @click="two(1)" :class="QuestionTwo == '1' ? 'fengqi' : ''">
                Yes
              </button><br>
              <button @click="two(2)" :class="QuestionTwo == '2' ? 'fengqi' : ''">
                No
              </button>
              <div>
                <button v-if="QuestionTwo != ''" class="jump" @click="start()"> Next question   </button>
              </div>
          </div>
          </van-swipe-item>
          <van-swipe-item>
            <div class="worry">
              <h3>How are your teeth crowded?</h3>
              <div class="level" @click="three(1)" :class="QuestionThree == '1' ? 'fengqi' : ''"><img src="@/img/1轻度与无拥挤.gif" alt=""><p>mild or no crowding</p></div>
              <div class="level" @click="three(2)" :class="QuestionThree == '2' ? 'fengqi' : ''"><img src="@/img/2中度拥挤.gif" alt=""><p>Moderately crowded</p></div>
              <div class="level" @click="three(3)" :class="QuestionThree == '3' ? 'fengqi' : ''"><img src="@/img/3中度加.gif" alt=""><p>Moderate+</p></div>
              <div>
                <button v-if="QuestionThree != ''" class="jump" @click="start()"> Next question   </button>
              </div>
            </div>
          </van-swipe-item>
          <van-swipe-item>
            <div class="worry">
              <h3>Of the images below, which one best <br>describes your teeth spacing?</h3>
              <div class="level" @click="four(1)" :class="QuestionFour == '1' ? 'fengqi' : ''"><img src="@/img/1轻度牙缝间隙.gif" alt=""><p>mild or no extra space</p></div>
              <div class="level" @click="four(2)" :class="QuestionFour == '2' ? 'fengqi' : ''"><img src="@/img/2中度牙缝问题.gif" alt=""><p>Moderate</p></div>
              <div class="level" @click="four(3)" :class="QuestionFour == '3' ? 'fengqi' : ''"><img src="@/img/3中度加牙缝问题.gif" alt=""><p>Moderate+</p></div>
              <div>
                <button v-if="QuestionFour != ''" class="jump" @click="start()"> Next question   </button>
              </div>
            </div>
          </van-swipe-item>
          <van-swipe-item>
            <div class="data">
              <h3>Where would you like us to send your results?</h3>
              <h4>We will only share information and<br>promotions related to be@me clear aligner <br>treatment and products to your email.</h4>
              <el-input v-model="mail" maxlength="40" placeholder="Email"></el-input>
              <div>
                <button  class="jump" @click="kap1()">continue</button>
              </div>
            </div>
          </van-swipe-item>
          <van-swipe-item>
            <div class="whether">
              <h3>Do any of the following apply to you? <br>You can choose more than one.</h3>
              <button @click="five(1)" :class="QuestionFive == '1' ? 'fengqi' : ''">
                I’m going to get pregnant during myclear aligner treatment
              </button><br>
              <button @click="five(2)" :class="QuestionFive == '2' ? 'fengqi' : ''">
                I still have my baby teeth
              </button><br>
              <button @click="five(3)" :class="QuestionFive == '3' ? 'fengqi' : ''">
                I am under the age of 12
              </button><br>
              <button @click="five(4)" :class="QuestionFive == '4' ? 'fengqi' : ''">
                None of these apply to me
              </button>
              <div>
                <button v-if="QuestionFive != ''" class="jump" @click="start()"> Next question   </button>
              </div>
            </div>
          </van-swipe-item>
          <van-swipe-item>
            <div class="data">
              <h3>Your assessment is complete!</h3>
              <h4>We will only share useful information and promotions related to<br>be@me clear aligner treatment and products to your email.</h4>
              <el-input v-model="first_name" placeholder="First Name"></el-input>
              <el-input v-model="middle_name" placeholder="Middle Name"></el-input>
              <el-input v-model="last_name" placeholder="Last Name"></el-input>
              <el-input v-model="Phone" placeholder="Number"></el-input>
              <p >
                <input type="checkbox" checked="checked" />Follow be@me for our latest updates
              </p>
              <div>
                <button  class="jump" @click="kap2()">get your results</button>
              </div>

            </div>
          </van-swipe-item>
          <van-swipe-item>
            <!-- <div v-if="QuestionFive == '4' " class="data-success">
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
            </div> -->
            <div class="data-success">
                <img src="@/img/steps2x2.png" alt="" />
                <h3>
                  Hey there,<br />
                  Unfortunately after receiving results <br>
                  from the 30 second be@me preliminary<br>
                  assessment you may not be suitable for<br>
                  our aligner treatement process. <br>
                  Follow us on instagram <br>
                  @my_beame for updates on other up <br>
                  and coming products that could be <br>
                  suitable for you. We wish you the best!
                </h3>
                <router-link to="/zh-en"><button>Return to homepage</button></router-link>
            </div>
          </van-swipe-item>
        </van-swipe>
        </div>
        <p v-if="Previous == 1"></p>
        <button v-else @click="back()">&lt; return</button>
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
import { submitQuestionnaire, intoQuestionnairePage } from "@/api/outpatient";
import ClientIp from "@/components/ClientIp.vue";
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
    Bottomen,
    ClientIp
  },
  data() {
    return {
      first_name: "",
      middle_name: "",
      last_name: "",
      mail: "",
      Phone: "",

      QuestionOne: "",
      QuestionTwo: "",
      QuestionThree: "",
      QuestionFour: "",
      QuestionFive: "",
      uresData: {},
      Previous: 1,
      fbqEventId: new Date().getTime(),
      clientInfo: {},
    };
  },
  mounted() {
    var uresData = {
      fbqEventId: this.fbqEventId,
    };
    intoQuestionnairePage(uresData).then((res) => {
      //网页浏览量接口
    });
    window.fbq("track", "Questionnaire page", {}, { eventID: this.fbqEventId });
    this.$root.$refs.loading.start();
    fetch('https://api.ipify.org?format=json')
    .then(x => x.json())
    .then(({ ip }) => {
      this.$root.$refs.loading.finish();
      
        this.clientInfo.query = ip;
     

    });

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

    //轮播返回上一页事件
    back: function (event) {
      this.$refs.swipe.prev();
      if (this.Previous == 1) {
        return;
      } else {
        this.Previous -= 1;
      }
    },

    //点击赋值 按钮变色  轮播切换下一页
    start() {
      // debugger;
      this.$refs.swipe.next();
      this.Previous += 1;
    },
    one(QuestionOne) {
      this.QuestionOne = QuestionOne;
    },
    two(QuestionTwo) {
      this.QuestionTwo = QuestionTwo;
    },
    three(QuestionThree) {
      this.QuestionThree = QuestionThree;
    },
    four(QuestionFour) {
      this.QuestionFour = QuestionFour;
    },
    five(QuestionFive) {
      this.QuestionFive = QuestionFive;
    },
    six(QuestionSix) {
      this.QuestionSix = QuestionSix;
    },

    //发送请求事件
    kap1() {
      if (
        /^.{4,23}@.{2,20}\..{1,18}$/.test(
          this.mail
        ) == false
      ) {
        this.$message({
          message: "Please fill in the correct email",
          type: "warning",
        });
        return;
      }
      this.active = 6;
      var uresData = {
        question_1: this.QuestionOne,
        question_2: this.QuestionTwo,
        question_3: this.QuestionThree,
        question_4: this.QuestionFour,
        // question_5: this.QuestionFive,
        // question_6: this.QuestionSix,
        email: this.mail,
        fbqEventId: this.fbqEventId,
        ip_address: this.clientInfo.query,
        // location: this.clientInfo.city+', '+this.clientInfo.country,
        last_status: 0,
      };
      submitQuestionnaire(uresData).then((res) => {
        this.Previous += 1;
        this.$refs.swipe.next();
      });
    },
    //发送请求事件
    kap2() {
      if (this.first_name == "") {
        this.$message({
          message: "Please fill in your First name",
          type: "warning",
        });
        return;
      }
      if (this.last_name == "") {
        this.$message({
          message: "Please fill in your Last name",
          type: "warning",
        });
        return;
      }
      if (/^[0-9]\d{4,10}$/.test(this.Phone) == false) {
        this.$message({
          message: "Please fill in the correct phone number",
          type: "warning",
        });
        return;
      }

      let appoint = this.QuestionFive == '4' ? 1 : 0;

      var uresData = {
        question_1: this.QuestionOne,
        question_2: this.QuestionTwo,
        question_3: this.QuestionThree,
        question_4: this.QuestionFour,
        question_5: this.QuestionFive,
        // question_6: this.QuestionSix,
        appointment: appoint,
        first_name: this.first_name,
        middle_name: this.middle_name,
        last_name: this.last_name,
        phone: this.Phone,
        email: this.mail,
        fbqEventId: this.fbqEventId,
        ip_address: this.clientInfo.query,
        // location: this.clientInfo.city+', '+this.clientInfo.country,
        last_status: 1,
        lang_status:"en"
      };
      submitQuestionnaire(uresData).then((res) => {
        if (res.code == 200) {
          window.fbq(
            "track",
            "Questionnaire submitted",
            { em: this.mail.trim().toLowerCase() },
            { eventID: this.fbqEventId }
          );
        }
        if(this.QuestionFive == '4')
        this.$router.push('/zh-en/completequestionnaire')
        else 
        {
          this.Previous += 1
          this.$refs.swipe.next()
        }
       
      });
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
.beame_test .data > p {
  margin-top:10px !important;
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
