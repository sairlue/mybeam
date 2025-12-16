<template>
  <div class="beame_forget">
    <div class="container-xl">
       <div class="logo">
        <router-link to="/zh-en/sign"
          ><img src="@/img/branogo2x.png" alt="" />Personal files</router-link
        >
      </div>
      <div class="Forget">
        <div class="reset">
          <h2>Forgot Password</h2>
          <p style="margin-top: 50px">
            We will send the new password to the following email. Please fill in the correct email
          </p>
          <van-field v-model="mail" label="Email" placeholder="Please enter email" />
          <button @click="sign" class="send">Send Email</button>
          <h3>Forgot email？</h3>
          <p>Please contact your dentist or clinic staff directly.</p>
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
      href: 'https://beamealigners.com/zh-en/forget'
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
          message: "Please enter email",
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
              message: "Sent successfully",
            })
            .then(() => {
              this.$router.push("/zh-en/sign");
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
