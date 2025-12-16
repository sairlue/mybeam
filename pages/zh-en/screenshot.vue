<template>
<div class="beame_screenshot">
  <div class="container-xl">
    <div class="hade">
      <router-link to="/zh-en/about"
        ><img src="@/img/button icon@2x2.png" alt="" />&nbsp;Book an
        appointment</router-link
      >
    </div>
    <div class="row">
      <div class="time">
        <h3>Scan Appointmentt</h3>
        <h5>
          Date&nbsp;&nbsp;
          <span style="color: #323e48">{{ time.date }}</span>
        </h5>
        <h5>
          Time&nbsp;&nbsp;
          <span style="color: #323e48"
            ><span>
              {{ time.showTime }}
            </span>
            <!-- <span v-if="time.start > 12">
              PM{{ time.start }}:00-PM{{ parseInt(this.time.start) + 1 }}:00
            </span> -->
            </span
          >
        </h5>
      </div>
      <div class="clinic">
        <h4>{{ city.name }}</h4>
        <p>Office hours : {{ city.BH }}</p>
        <p>Tel : {{ city.phone }}</p>
        <p>Address : {{ city.address }}</p>
      </div>
      <div class="data">
        <h5>
          Name&nbsp;&nbsp;<span style="color: #323e48">{{
            liaison.first_name+' '+liaison.middle_name+' '+liaison.last_name
          }}</span>
        </h5>
        <h5>
          Mobile&nbsp;&nbsp;<span style="color: #323e48">{{
            liaison.userPhone
          }}</span>
        </h5>
        <h5>
          Email&nbsp;&nbsp;<span style="color: #323e48">{{
            liaison.mail
          }}</span>
        </h5>
        <p>
          The process will last around 1 hour, including teeth scan, result
          analysis and professional dental advice. Please arrive 10 minutes in
          advance for your best experience.
        </p>
        <h3>
          You will receive your personalised treatment plan within 3 days after
          the 3D teeth scan.
        </h3>
        <div class="botttom">
          <button style="cursor: pointer" @click="kap1()" >
            Confirm & Book
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
</template>
<script>
import { confirmAppointmentClinicen } from "@/api/outpatient";
export default {
  head: {
    title: "Be@me",
    link: [
      {
        rel: "canonical",
        href: "https://beamealigners.com/zh-en/screenshot",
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
    this.$root.$refs.loading.start();
    this.liaison = JSON.parse(localStorage.getItem("liaison")); //获取本地数据
    this.city = JSON.parse(localStorage.getItem("city"));
    this.time = JSON.parse(localStorage.getItem("time"));
    this.$root.$refs.loading.finish();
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
        //appointmentEnd: [parseInt(this.time.start) + 1] * 2,
        outpatientId: this.city.id,
        first_name: this.liaison.first_name,
        middle_name: this.liaison.middle_name,
        last_name: this.liaison.last_name,
        phone: this.liaison.userPhone,
        email: this.liaison.mail,
        gender: this.liaison.sex,
        birthday_date:this.liaison.birthday_date,
        fbqEventId: this.fbqEventId,
        lang_status:"en"
      };
     
      //预约请求
      
      confirmAppointmentClinicen(uresData).then((res) => {
       
        if (res.code == 200) {
          window.fbq("track", "Booked appointment"),
            { em: this.liaison.mail.trim().toLowerCase() },
            { eventID: this.fbqEventId };
           
          this.$router.push("/zh-en/complete");
        }
        // this.$router.push("/zh-en/complete");
      });
    },
  },
};
</script>
<style>
@import '~assets/screenshot.css';

.beame_screenshot .clinic > h4 {
  font-size: 19px;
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
@media all and (max-width: 570px) {
  .beame_screenshot .clinic > h4 {
    font-size: 17px;
  }
}
</style>