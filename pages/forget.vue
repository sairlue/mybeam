<template>
  <div class="beame_forget">
    <div class="container-xl">
       <div class="logo">
        <router-link to="/sign"
          ><img src="../img/branogo2x.png" alt="" />會員專區</router-link
        >
      </div>
      <div class="Forget">
        <div class="reset">
          <h2>忘記密碼</h2>
          <p style="margin-top: 50px">
            我們會把新的密碼發送到以下電郵 請填寫正確電郵
          </p>
          <van-field v-model="mail" label="電郵" placeholder="請輸入電郵" />
          <button @click="sign" class="send">發送郵件</button>
          <h3>忘記電郵？</h3>
          <p>請直接聯絡你的牙醫 / 診所負責人</p>
        </div>
      </div>
    </div>
    <ClientIp></ClientIp>
  </div>
</template>
<script>
import { sendMail } from "@/api/outpatient";
import ClientIp from "@/components/ClientIp.vue";
export default {
  head:{
    title: 'Be@me',
    link: [{
      rel: 'canonical',
      href: 'https://beamealigners.com/forget'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/forget',
      hreflang: 'zh-hk'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/zh-en/forget',
      hreflang: 'zh-en'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/zh-mo/forget',
      hreflang: 'zh-mo'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/forget',
      hreflang: 'x-default'
    }
    ]
  },
  components: {
    ClientIp
  },
  data() {
    return {
      mail: "",
      uresData: {},
    };
  },
  methods: {
    //返回上一层
    back() {
      this.$router.go(-1);
    },
    //发送改密码事件
    sign() {
      if (this.mail == "") {
        this.$message({
          message: "請輸入電郵",
          type: "warning",
        });
        return;
      }

      this.subData = Object.assign(this.uresData);
      var uresData = {
        mail: this.mail,
      };
      //改密码请求
      sendMail(uresData).then((res) => {
        if (res.code == 200) {
          this.$dialog
            .alert({
              message: "發送成功",
            })
            .then(() => {
              this.$router.push("/sign");
            });
        }
      });
    },
  },
};
</script>
<style scoped>
@import '~assets/forget.css';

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
