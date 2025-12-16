<template>
  <div class="beame_sign">

    <!-- 会员头部封装 -->
      <Memberen></Memberen>
    <div class="container-xl">
      <div class="sign">
        <img src="@/img/brandlogo3.png" alt="" />
        <van-field v-model="email" label="email" placeholder="Please enter email" />
        <van-field
          v-model="password"
          type="password"
          label="Password"
          placeholder="Please enter password"
        />
        <div style="margin-top: 40px">
          <router-link to="/zh-en/forget">Forgot password？</router-link><br />
        </div>
        <button @click="sign">Login</button>
      </div>
    </div>
    <ClientIp></ClientIp>
  </div>
</template>
<script>
import { login, sendClientIp } from "@/api/outpatient";
import { osName } from 'mobile-device-detect';
import ClientIp from "@/components/ClientIp.vue";

import Memberen from "@/components/Memberen.vue";

export default {
  head:{
    title: 'Beame Clear Aligners | My Account',
    link: [{
      rel: 'canonical',
      href: 'https://beamealigners.com/zh-en/sign'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/sign',
      hreflang: 'zh-hk'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/zh-en/sign',
      hreflang: 'zh-en'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/zh-mo/sign',
      hreflang: 'zh-mo'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/sign',
      hreflang: 'x-default'
    }
    ],
    meta: [
      {
        name: "title",
        content:
          "Beame Clear Aligners | My Account",
      },
      {
        name: "description",
        content:
          "Check out our latest news here. ",
      },
    ],
  },


  components: {
    Memberen,ClientIp
  },
  data() {
    return {
      visible: false,
      dialogTableVisible: false,
      email: "",
      password: "",
      uresData: {},
    };
  },
  mounted(){
    this.$root.$refs.loading.start();
    this.$root.$refs.loading.finish();
  },
  methods: {
    //登录请求事件
    sign() {
      if (this.email == "") {
        this.$message({
          message: "Please enter email",
          type: "warning",
        });
        return;
      }
      if (this.password == "") {
        this.$message({
          message: "Please enter password",
          type: "warning",
        });
        return;
      }
      this.subData = Object.assign(this.uresData);
      var uresData = {
        email: this.email,
        password: this.password,
      };
      // 发送请求
      login(uresData).then( (res) => {
        
        if(typeof(res) !== 'undefined' ){
          if (res.code == 200) {
         
         localStorage.setItem("data",JSON.stringify( res.data));
         var datas = localStorage.getItem("data");
        
         this.$router.push("/zh-en/personal");
         }
        }else{
          this.$message({
          message: "Your email and password is wrong",
          type: "warning",
        });
        return;
        }
        
      });
    },
  },
};
</script>
<style>
@import '~assets/sign.css';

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
</style>