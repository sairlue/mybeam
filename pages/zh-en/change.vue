<template>
  <div class="beame_change">

    <div class="container-xl">
      <div class="logo">
        <router-link to="/zh-en/personal"
          ><img src="@/img/branogo2x.png" alt="" />Personal files</router-link
        >
      </div>
      <div class="Password">
        <h2>Reset Password</h2>
        <div class="body2">
          <div class="body2-3">
            <el-input
              placeholder="Please enter password"
              v-model="newPassword"
              show-password
            ></el-input>
            <div class="body2-4">New Password</div>
          </div>
          <div>
            <div class="body2-5">
              <img src="@/img/star234.png" alt="" />&nbsp;&nbsp;Consist of at
              least 6 characters
            </div>
            <div class="body2-5">
              <img src="@/img/star234.png" alt="" />&nbsp;&nbsp;Include letters
              and digits
            </div>
          </div>
          <div class="body2-3-1">
            <el-input
              placeholder="Please enter password"
              v-model="newPassworda"
              show-password
            ></el-input>
            <div class="body2-4-1">Re-enter Password</div>
          </div>

          <button @click="sign" class="body2-8">Reset Password</button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { resetPassword } from "@/api/outpatient";
export default {

  head:{
    title: 'Be@me',
    link: [{
      rel: 'canonical',
      href: 'https://beamealigners.com/zh-en/change'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/change',
      hreflang: 'zh-hk'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/zh-en/change',
      hreflang: 'zh-en'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/zh-mo/change',
      hreflang: 'zh-mo'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/change',
      hreflang: 'x-default'
    }
    ]
  },

  data() {
    return {
      newPassword: "",
      newPassworda: "",
      uresData: {},
    };
  },

  mounted() {
    // 获取本地储存数据
    this.data = JSON.parse(localStorage.getItem("data"));
  },

  methods: {
    //重置密码事件
    sign() {
      if (this.newPassword == "") {
        this.$message({
          message: "Please enter the password",
          type: "warning",
        });
        return;
      }

      if (this.newPassworda != this.newPassword) {
        this.$message({
          message: "The second password input is incorrect",
          type: "warning",
        });
        return;
      }
      this.uresData = this.data.user;
      
      var uresData = {
        userid:this.uresData.id,
        password: this.newPassword,
      };
      //重置密码请求
      resetPassword(uresData).then((res) => {
        if (res.code == 200) {
          this.$dialog
            .alert({
              message: "Successfully reset password",
            })
            .then(() => {
             this.$router.push("/zh-en/personal");
            });
        }
      });
    },
  },
};
</script>
<style>
@import '~assets/change.css';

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