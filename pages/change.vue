<template>
  <div class="beame_change">

    <div class="container-xl">
      <div class="logo">
        <router-link to="/personal"
          ><img src="../img/branogo2x.png" alt="" />會員專區</router-link
        >
      </div>
      <div class="Password">
        <h2>重設密碼</h2>
        <div class="body2">
          <div class="body2-3">
            <el-input
              placeholder="請輸入密碼"
              v-model="newPassword"
              show-password
            ></el-input>
            <div class="body2-4">新密碼</div>
          </div>
          <div>
            <div class="body2-5">
              <img src="../img/star234.png" alt="" />&nbsp;&nbsp;至少6位數
            </div>
            <div class="body2-5">
              <img src="../img/star234.png" alt="" />&nbsp;&nbsp;可包含字母數位
            </div>
          </div>
          <div class="body2-3-1">
            <el-input
              placeholder="請輸入密碼"
              v-model="newPassworda"
              show-password
            ></el-input>
            <div class="body2-4-1">再次確認新密碼</div>
          </div>

          <button @click="sign" class="body2-8">重設密碼</button>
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
      href: 'https://beamealigners.com/change'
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
    this.$root.$refs.loading.start();
    this.$root.$refs.loading.finish();
    this.data = JSON.parse(localStorage.getItem("data"));
  },

  methods: {
    //重置密码事件
    sign() {
      if (this.newPassword == "") {
        this.$message({
          message: "請輸入密碼",
          type: "warning",
        });
        return;
      }

      if (this.newPassworda != this.newPassword) {
        this.$message({
          message: "2次密碼輸入不正確",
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
              message: "成功重設密碼",
            })
            .then(() => {
              this.$router.push("/personal");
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
  font-family: "GenSenMaruGothicTW-Bold";
}

p,
span,
div {
  font-family: "GenSenMaruGothicTW-Regular";
}
</style>
