<template>
  <div class="beame_clinic">
    <div class="container-xl top">
      <div class="hade">
        <router-link to="/about"><img src="../img/button icon@2x2.png" alt="" />&nbsp;預約口腔掃描</router-link>
      </div>
      <div class="row">
        <div class="step">
          <img src="../img/Group71632x.png" alt="" /><br />
          <span>選擇診所</span>
          <span style="color: #cccccc">日期時間</span>
          <span style="color: #cccccc">聯絡資料</span>
        </div>
        <div class="clinic">
          <div>
            <button>{{ data.city }}</button>
            <h3>{{ data.name }}</h3>
            <img :src="data.img" alt="" />
            <p>
              <img src="../img/icons@2x1.png" alt="" />&nbsp;{{ data.phone }}
            </p>
            <p>
              <img src="../img/button icon@2x1.png" alt="" />&nbsp;{{ data.BH }}
            </p>
            <p>
              <img src="../img/button icon_1@2x1.png" alt="" />&nbsp;{{
                data.address
              }}
            </p>
          </div>
          <button @click="kap1(data)">下一步</button>
          <p>完成口腔掃描後，你將在3天內收到度<br />身訂制的矯正計畫</p>
        </div>
      </div>
    </div>
    <ClientIp></ClientIp>
  </div>
</template>
<script>

import ClientIp from "@/components/ClientIp.vue";
export default {
  head: {
    title: "Be@me",
    link: [
      {
        rel: "canonical",
        href: "https://beamealigners.com/clinic",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/clinic",
        hreflang: "zh-hk",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-en/clinic",
        hreflang: "zh-en",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-mo/clinic",
        hreflang: "zh-mo",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/clinic",
        hreflang: "x-default",
      },
    ],
    script: [
      {
        innerHTML:
          "gtag('event', 'conversion', {'send_to': 'AW-10885346738/ExPrCOPegLUDELLrxMYo'}",
      },
    ],
    __dangerouslyDisableSanitizers: ['innerHTML']
  },
  components: {
    ClientIp
  },
  data() {
    return {
      data: [{}],
    };
  },
  mounted() {
    this.$root.$refs.loading.start();
    this.$root.$refs.loading.finish();
    this.data = JSON.parse(localStorage.getItem("city")); //获取本地数据
  },
  methods: {

    //跳转事件
    kap1(city) {
      this.$router.push("/time");
    },
  },
};
</script>
<style scoped>
@import '~assets/clinic.css';

.step span:nth-child(4) {
  margin: 0 158px;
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

@media all and (max-width: 992px) {
  .beame_clinic .clinic>div>button {
    width: 20%;
  }
}

@media all and (max-width: 570px) {
  .beame_clinic .hade>a {
    font-size: 18px;
  }
}
</style>
