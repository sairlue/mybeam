<template>
  <div class="beame_clinic">
    <div class="container-xl top">
      <div class="hade">
        <router-link to="/zh-en/about"><img src="@/img/button icon@2x2.png" alt="" />&nbsp;Book an
          appointment</router-link>
      </div>
      <div class="row">
        <div class="step">
          <img src="@/img/Group71632x.png" alt="" /><br />
          <span>Select Clinic</span>
          <span style="color: #cccccc">Date & Time</span>
          <span style="color: #cccccc">Contact Info</span>
        </div>
        <div class="clinic">
          <div>
            <button>{{ data.city }}</button>
            <h3>{{ data.name }}</h3>
            <img :src="data.img" alt="" />
            <p>
              <img src="@/img/icons@2x1.png" alt="" />&nbsp;{{ data.phone }}
            </p>
            <p>
              <img src="@/img/button icon@2x1.png" alt="" />&nbsp;{{ data.BH }}
            </p>
            <p>
              <img src="@/img/button icon_1@2x1.png" alt="" />&nbsp;{{
                data.address
              }}
            </p>
          </div>
          <button @click="kap1(data)">Next</button>
          <p>
            You will receive your personalised treatment<br />
            plan within 3 days after the 3D teeth scan.
          </p>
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
        href: "https://beamealigners.com/zh-en/clinic",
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
    this.data = JSON.parse(localStorage.getItem("city")); //获取本地数

  },
  methods: {
    //跳转事件
    kap1(city) {
      this.$router.push("/zh-en/time");
    },
  },
};
</script>
<style>
@import '~assets/clinic.css';

.step span:nth-child(4) {
  margin: 0 120px;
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

@media all and (max-width: 992px) {
  .beame_clinic .clinic>div>button {
    width: 33%;
  }
}

@media all and (max-width: 570px) {
  .beame_clinic .step span:nth-child(4) {
    margin: 0 28px;
  }
}
</style>
