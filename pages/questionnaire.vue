<template>
  <div class="beame_test">

    <!-- 导航组件封装 -->
    <Navigation></Navigation>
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
          <div :class="Previous == 9 ? 'Change' : (Previous > 9 ? 'Change3' : '')" class="schedule"><div :class="Previous == 9 ? 'point1' : (Previous > 9 ? 'point3' : '')" class="point"></div></div>
        </div>
        <div class="swipea">
        <van-swipe  class="my-swipe"  :loop="false" :autoplay="-1" ref="swipe" :touchable="false"  :show-indicators="false">
          <van-swipe-item >
            <div class="assessment-button">
              <img src="../img/icon2x.png" alt=""><br>
              <h3>歡迎來到 <span style="font-family: Omnium-ExtraBold">be@me</span></h3>
              <p>30秒測試， <br> 看看隱形矯正適不適合你</p>
              <button  class="jump" @click="start()">
                立即開始
              </button>
            </div>
          </van-swipe-item>

          <van-swipe-item>
            <div class="Why">
              <h3>你為什麼想矯正牙齒？</h3>
              <button @click="one(1)" :class="QuestionOne == '1' ? 'fengqi' : ''">
                沒有佩戴保持器，二次矯正</button
              ><br />
              <button @click="one(2)" :class="QuestionOne == '2' ? 'fengqi' : ''">
                我的牙齒不好看（有明顯的牙齒問題）</button
              ><br />
              <button @click="one(3)" :class="QuestionOne == '3' ? 'fengqi' : ''">
                牙齒已經影響到我的健康問題</button
              ><br />
              <button @click="one(4)" :class="QuestionOne == '4' ? 'fengqi' : ''">
                準備參加聚會
              </button>
              <div>
                <button v-if="QuestionOne != ''" class="jump" @click="start()"> 下一題 </button>
              </div>

            </div>
          </van-swipe-item>

          <van-swipe-item>
            <div class="whether">
              <h3>你曾經佩戴過牙套嗎？</h3>
              <button @click="two(1)" :class="QuestionTwo == '1' ? 'fengqi' : ''">
                是
              </button><br>
              <button @click="two(2)" :class="QuestionTwo == '2' ? 'fengqi' : ''">
                否
              </button>
              <div>
                <button v-if="QuestionTwo != ''" class="jump" @click="start()"> 下一題 </button>
              </div>
          </div>
          </van-swipe-item>
          <van-swipe-item>
            <div class="worry">
              <h3>你的牙齒擁擠情況如何？</h3>
              <div class="level" @click="three(1)" :class="QuestionThree == '1' ? 'fengqi' : ''"><img src="../img/1轻度与无拥挤.gif" alt=""><p>輕度或無擁擠</p></div>
              <div class="level" @click="three(2)" :class="QuestionThree == '2' ? 'fengqi' : ''"><img src="../img/2中度拥挤.gif" alt=""><p>中度擁擠</p></div>
              <div class="level" @click="three(3)" :class="QuestionThree == '3' ? 'fengqi' : ''"><img src="../img/3中度加.gif" alt=""><p>中度+</p></div>
              <div>
                <button v-if="QuestionThree != ''" class="jump" @click="start()"> 下一題 </button>
              </div>
            </div>
          </van-swipe-item>
          <van-swipe-item>
            <div class="worry">
              <h3>你的牙縫情況如何？</h3>
              <div class="level" @click="four(1)" :class="QuestionFour == '1' ? 'fengqi' : ''"><img src="../img/1轻度牙缝间隙.gif" alt=""><p>輕度或無間隙</p></div>
              <div class="level" @click="four(2)" :class="QuestionFour == '2' ? 'fengqi' : ''"><img src="../img/2中度牙缝问题.gif" alt=""><p>中度</p></div>
              <div class="level" @click="four(3)" :class="QuestionFour == '3' ? 'fengqi' : ''"><img src="../img/3中度加牙缝问题.gif" alt=""><p>中度+</p></div>
              <div>
                <button v-if="QuestionFour != ''" class="jump" @click="start()"> 下一題 </button>
              </div>
            </div>
          </van-swipe-item>
          <van-swipe-item>
            <div class="data">
              <h3>請留下你的電郵地址</h3>
              <h4>我們會通過電郵分享你的結論以及<br>有關牙齒矯正的相關資訊及最新療程優惠</h4>
              <el-input v-model="mail" maxlength="40" placeholder="您的電子信箱"></el-input>
              <div>
                <button  class="jump" @click="kap1()">繼續</button>
              </div>
            </div>
          </van-swipe-item>
          <van-swipe-item>
            <div class="whether">
              <h3>您現在有以下情況嗎？</h3>
              <button @click="five(1)" :class="QuestionFive == '1' ? 'fengqi' : ''">
                目前正懷孕或有計劃懷孕
              </button><br>
              <button @click="five(2)" :class="QuestionFive == '2' ? 'fengqi' : ''">
                乳齒還未更換
              </button><br>
              <button @click="five(3)" :class="QuestionFive == '3' ? 'fengqi' : ''">
                年齡12歲以下
              </button><br>
              <button @click="five(4)" :class="QuestionFive == '4' ? 'fengqi' : ''">
                以上皆無
              </button>
              <div>
                <button v-if="QuestionFive != ''" class="jump" @click="start()"> 下一題 </button>
              </div>
            </div>
          </van-swipe-item>
          <van-swipe-item>
            <div class="data">
              <h3>我們已基本知曉您的情況！</h3>
              <h4>請在下方輸入您的具體聯繫方式，讓我們為您制定更好的矯齒方案。<br>我們會通過電郵與您分享關於矯齒的相關知識及節日特惠活動。</h4>
              <el-input v-model="first_name" placeholder="名字"></el-input>
              <el-input v-model="middle_name" placeholder="中間名"></el-input>
              <el-input v-model="last_name" placeholder="中間名"></el-input>
              <el-input v-model="Phone" placeholder="您的電話號碼"></el-input>
              <p >
                <input type="checkbox" checked="checked"/>我同意接收 be@me 發送的相關資訊。
              </p>
              <div>
                <button  class="jump" @click="kap2()">獲得結果</button>
              </div>

            </div>
          </van-swipe-item>
          <van-swipe-item>
            <!-- <div v-if="QuestionFive == '4' " class="data-success">
                <img src="../img/steps2x2.png" alt="" />
                <h3>
                  您好，<br> be@me團隊已對您的牙齒情況做出初步審核！<br />
                  初步判斷結果： <br>
                  您的牙齒情況適宜做be@me隱形矯正。。
                </h3>
                <router-link to="/about"
                  ><button @click="trackga">立即預約免費3D口掃</button></router-link
                ><br />
            </div> -->
            <div class="data-success">
                <img src="../img/steps2x2.png" alt="" />
                <h3>
                  您的牙齒情況不適合做 be@me 隱形矯正<br />
                  感謝您對我們的信任，<br>
                  be@me 還有很多相關牙齒護理產品。<br>
                  歡迎您來關注， be@me的instagram  <br>
                  賬號：my_beame，<br>
                  我們將不定時為您推送產品優惠信息及活動。
                </h3>
                <router-link to="/"><button>回到首頁</button></router-link>
            </div>
          </van-swipe-item>
        </van-swipe>
        </div>
        <p v-if="Previous == 1 || Previous==9"></p>
        <button v-else @click="back()">&lt; 返回</button>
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
import ClientIp from "@/components/ClientIp.vue";
import { submitQuestionnaire, intoQuestionnairePage } from "@/api/outpatient";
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
    Bottom,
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
    this.$root.$refs.loading.start();
    intoQuestionnairePage(uresData).then((res) => {
      //网页浏览量接口
    });
    window.fbq("track", "Questionnaire page", {}, { eventID: this.fbqEventId });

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
      alert("hi")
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
          message: "請填寫正確電郵",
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
        last_status: 0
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
          message: "請填寫姓名",
          type: "warning",
        });
        return;
      }
      if (this.last_name == "") {
        this.$message({
          message: "請填寫姓名",
          type: "warning",
        });
        return;
      }
      if (/^[0-9]\d{4,10}$/.test(this.Phone) == false) {
        this.$message({
          message: "請填寫正確電話號碼",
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
        last_name: this.last_name,
        middle_name: this.middle_name,
        phone: this.Phone,
        email: this.mail,
        fbqEventId: this.fbqEventId,
        ip_address: this.clientInfo.query,
        // location: this.clientInfo.city+', '+this.clientInfo.country,
        last_status: 1,
        lang_status:"ch"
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
        this.$router.push('/completequestionnaire')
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
.beame_test .data > p {
  margin-top:10px !important;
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
