<template>
<div class="beame_complete">
  <div class="container-xl">
    <div class="hade">
      <router-link to="/zh-en"
        ><img src="@/img/button icon@2x2.png" alt="" />&nbsp;front
        page</router-link
      >
    </div>
    <div class="success">
      <img src="@/img/steps@2x.png" alt="" />
      <h2>Booking Successful</h2>
      <img src="@/img/star line@2x.png" alt="" />
    </div>
    <!-- <div class="time">
        <h5>
          日期&nbsp;&nbsp;
          <span style="color: #323e48">{{ time.date }}</span>
        </h5>
        <h5>
          時段&nbsp;&nbsp;
          <span style="color: #323e48"
            ><span v-if="time.start - 1 < 12">
              AM{{ time.start }}:00-AM{{ parseInt(this.time.start) + 1 }}:00
            </span>
            <span v-if="time.start > 12">
              PM{{ time.start }}:00-PM{{ parseInt(this.time.start) + 1 }}:00
            </span></span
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
            liaison.userName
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
          檢查流程需要大約1小時，包括口腔掃描、結果分析及專家建議。
          請提前10分鐘到達，以便儘快開始檢查。
        </p>
        <h3>完成口腔掃描後，你將在3天內收到量身定制的矯正計畫</h3>
      </div> -->
    <!-- <div class="row">
      <div class="col-lg-6 Reserve">
        <h2>Real-name appointment</h2>
        <p>
          Since the reservation will be full, in order to avoid the waste of
          public reservation resources, please enter your credit card details to
          make a real-name reservation. If you need to reschedule after the
          real-name reservation, an additional HK$25 fee will not be charged.
        </p>
      </div>
      <div class="col-lg-6 pay">
        <form id="payment-form">
          <div id="payment-element">
          </div>
          <button id="submit">
            <div class="spinner hidden" id="spinner"></div>
            <span id="button-tex hiddent">Pay now</span>
          </button>
          <div id="payment-message" class="hidden"></div>
        </form>
      </div>
    </div> -->
    <div class="row map">
      <div class="col-lg-6 name">
        <h2>{{ city.name }}</h2>
        <div class="time">
          <h5>
            Date&nbsp;&nbsp;
            <span style="color: #323e48">{{ time.date }}</span>
          </h5>
          <h5>
            Time&nbsp;&nbsp;
            <span style="color: #323e48"
              ><span v-if="time.start - 1 < 12">
                AM{{ time.start }}:00-AM{{
                  parseInt(this.time.start) + 1
                }}:00
              </span>
              <span v-if="time.start > 12">
                PM{{ time.start }}:00-PM{{
                  parseInt(this.time.start) + 1
                }}:00
              </span></span
            >
          </h5>
        </div>
        <div class="clinic">
          <p>Office hours : {{ city.BH }}</p>
          <p>Tel： : {{ city.phone }}</p>
          <p>Address： : {{ city.address }}</p>
        </div>
      </div>
      <div class="col-lg-6 position">
        <img :src="city.img" alt="" />
      </div>
    </div>
  </div>

</div>
</template>

<script>
export default {
  head: {
    title: "Be@me",
    link: [
      {
        rel: "canonical",
        href: "https://beamealigners.com/zh-en/complete",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/complete",
        hreflang: "zh-hk",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-en/complete",
        hreflang: "zh-en",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-mo/complete",
        hreflang: "zh-mo",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/complete",
        hreflang: "x-default",
      },
    ],
  },

  data() {
    return {
      city: [{}],
      liaison: [{}],
      time: [{}],
    };
  },
  mounted() {
    this.liaison = JSON.parse(localStorage.getItem("liaison")); //获取本地数据
    this.city = JSON.parse(localStorage.getItem("city"));
    this.time = JSON.parse(localStorage.getItem("time"));
  },
  methods: {},
};
</script>
<style>
@import '~assets/complete.css';

.Reserve > p {
  padding: 0 20%;
}
.position > img {
  width: 77%;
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
  .beame_complete .baidumap {
    width: 100%;
  }
  .beame_complete .Reserve > p {
    padding: 0 10%;
  }
}
</style>
