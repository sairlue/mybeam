<template>
  <div class="beame_sign">

    <!-- 会员头部封装 -->
      <Member></Member>
    <div class="container-xl">
      <div class="sign">
        <img src="../img/brandlogo3.png" alt="" />
        <van-field v-model="email" label="帳號" placeholder="請輸入電郵" />
        <van-field
          v-model="password"
          type="password"
          label="密碼"
          placeholder="請輸入密碼"
        />
        <div style="margin-top: 40px">
          <router-link to="/forget">忘記密碼？</router-link><br />
        </div>
        <button @click="sign">登入</button>
      </div>
    </div>
    <ClientIp></ClientIp>
  </div>
</template>
<script>
import { login } from "@/api/outpatient";
import ClientIp from "@/components/ClientIp.vue";
import Member from "@/components/Member.vue";

export default {
  head:{
    title: 'Beame Clear Aligners - 香港隱形牙套 | 會員中心',
    link: [{
      rel: 'canonical',
      href: 'https://beamealigners.com/sign'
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
          "Beame Clear Aligners - 香港隱形牙套 | 會員中心",
      },
      {
        name: "description",
        content:
          "Beame會員中心",
      },
    ],
  },

  components: {
    Member,
    ClientIp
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
  mounted() {
    this.$root.$refs.loading.start();
    this.$root.$refs.loading.finish();
  },
  methods: {
    //登录请求事件
    sign() {
      if (this.email == "") {
        this.$message({
          message: "請輸入手機號",
          type: "warning",
        });
        return;
      }
      if (this.password == "") {
        this.$message({
          message: "請輸入密碼",
          type: "warning",
        });
        return;
      }
      this.subData = Object.assign(this.uresData);
      var uresData = {
        // phone: this.phone,
        email: this.email,
        password: this.password,
      };
      // 发送请求
      login(uresData).then((res) => {
        if(typeof(res) !== 'undefined' ){
          if (res.code == 200) {
            localStorage.setItem("data", JSON.stringify(res.data));
            this.$router.push("/personal");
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
  font-family: "GenSenMaruGothicTW-Bold";
}
p,
span,
div {
  font-family: "GenSenMaruGothicTW-Regular";
}
</style>