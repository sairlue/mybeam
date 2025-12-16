<template>
<div class="beame_screenshot">
  <div class="container-xl">
    <div class="hade">
      <router-link to="/about"
        ><img
          src="../img/button icon@2x2.png"
          alt=""
        />&nbsp;預約口腔掃描</router-link
      >
    </div>
    <div class="row">
      <div class="time">
        <h3>口腔掃描預約</h3>
        <h5>
          日期&nbsp;&nbsp;
          <span style="color: #323e48">{{ time.date }}</span>
        </h5>
        <h5>
          時段&nbsp;&nbsp;
          <span style="color: #323e48"
            ><span>
              {{ time.showTime }}
            </span>
            <!-- <span v-if="time.start > 12">
              下午{{ time.start }}:00-下午{{ parseInt(this.time.start) + 1 }}:00
            </span> -->
            </span
          >
        </h5>
      </div>
      <div class="clinic">
        <h4>{{ city.name }}</h4>
        <p>就診時間 : {{ city.BH }}</p>
        <p>聯繫電話 : {{ city.phone }}</p>
        <p>地址 : {{ city.address }}</p>
      </div>
      <div class="data">
        <h5>
          姓名&nbsp;&nbsp;<span style="color: #323e48">{{
            liaison.first_name+liaison.middle_name+liaison.last_name
          }}</span>
        </h5>
        <h5>
          手機&nbsp;&nbsp;<span style="color: #323e48">{{
            liaison.userPhone
          }}</span>
        </h5>
        <h5>
          電郵&nbsp;&nbsp;<span style="color: #323e48">{{ liaison.mail }}</span>
        </h5>
        <p>
          檢查流程需要大約半小時，包括口腔掃描、結果分析及專家建議。 請提前10分鐘到達，以便儘快開始檢查。
        </p>
        <h3>完成口腔掃描後，你將在10天內收到量身定制的矯正計畫</h3>
        <div class="botttom">
          <button style="cursor: pointer" @click="kap1()">
            回到首頁
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
</template>
<script>
import { confirmAppointmentClinic } from "@/api/outpatient";
export default {
  head: {
    title: "Be@me",
    link: [
      {
        rel: "canonical",
        href: "https://beamealigners.com/screenshot",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/screenshot",
        hreflang: "zh-hk",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-en/screenshot",
        hreflang: "zh-en",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-mo/screenshot",
        hreflang: "zh-mo",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/screenshot",
        hreflang: "x-default",
      },
    ],
  },

  data() {
    return {
      city: [{}],
      liaison: [{}],
      time: [{}],
      fbqEventId: new Date().getTime(),
    };
  },
  mounted() {
    this.liaison = JSON.parse(localStorage.getItem("liaison")); //获取本地数据
    this.city = JSON.parse(localStorage.getItem("city"));
    this.time = JSON.parse(localStorage.getItem("time"));
  },
  methods: {
    trackga() {
      var callback = function () {
        if (typeof url != "undefined") {
          window.location = url;
        }
        gtag("event", "conversion", {
          send_to: "AW-10885346738/iYDhCIurgbUDELLrxMYo",
          event_callback: callback,
        });
        return false;
      };
    },

    //转换时间
    GetHb: function (e) {
      var time = e.appointmentStart;
      var bh = "";
      if (time % 2 == 0) {
        bh = parseInt(time / 2) + ":00";
      } else {
        bh = parseInt(time / 2) + ":30";
      }
      time = e.appointmentEnd;
      if (time % 2 == 0) {
        bh += "-" + parseInt(time / 2) + ":00";
      } else {
        bh += "-" + parseInt(time / 2) + ":30";
      }
      e["BH"] = bh;
      var count = parseInt((e.appointmentEnd - e.appointmentStart) / 2);
      e["TimeCount"] =
        (e.appointmentEnd - e.appointmentStart) % 2 == 0 ? count : count + 1;
      return bh;
    },

    //预约事件
    kap1() {
      var uresData = {
        appointmentDate: this.time.date.split("/").reverse().join("-"),
        appointmentTime: this.time.start,
       // appointmentEnd: [parseInt(this.time.start) + 1] * 2,
        outpatientId: this.city.id,
        first_name: this.liaison.first_name,
        middle_name: this.liaison.middle_name,
        last_name: this.liaison.last_name,
        phone: this.liaison.userPhone,
        email: this.liaison.mail,
        gender: this.liaison.sex,
        fbqEventId: this.fbqEventId,
        birthday_date:this.liaison.birthday_date,
        lang_status:"ch"
      };
      //预约请求
      confirmAppointmentClinic(uresData).then((res) => {
        if (res.code == 200) {
          window.fbq("track", "Booked appointment"),
            { em: this.liaison.mail.trim().toLowerCase() },
            { eventID: this.fbqEventId };
          this.$router.push("/");
        }
        // this.$router.push("/complete");
      });
    },
  },
};
</script>
<style>
@import '~assets/screenshot.css';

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
  .beame_screenshot .hade > a {
    font-size: 18px;
  }
}
</style>