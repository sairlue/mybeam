
<template>
  <div>
    <div class="container-xl">
      <div class="top">
        <div class="logo">
          <router-link to="/zh-en"
            ><img src="../img/branogo2x.png" alt=""
          /></router-link>
          <h3 @click="jump">be@me Home</h3>
            <el-dropdown>
              <el-button type="text">
                <h4 class="language">language<i class="el-icon-arrow-down el-icon--right"></i></h4>
              </el-button>
              <el-dropdown-menu slot="dropdown" class="language_dropdown">
                <el-dropdown-item @click.native="gotoThisPath('/zh-en')">English</el-dropdown-item>
                <el-dropdown-item @click.native="gotoThisPath('/')">繁體中文</el-dropdown-item> 
              </el-dropdown-menu>
            </el-dropdown>
          <!-- <div class="head-2"> -->
            <!-- <h3>EN</h3> -->
            <!-- <div> -->
              <!-- <el-button type="text" @click="dialogTableVisible = true"
                ><img class="head-tou-img" src="../img/香港.png" alt="" /> -->
                <!-- <h4 style="float: right; margin: 15px 0 0 5px; font-size: 18px">
            語言
          </h4> -->
              <!-- </el-button> -->

              <!-- <el-dialog
                :append-to-body="true"
                :visible.sync="dialogTableVisible"
              >
                <div class="head-tou-1-en">
                  <p>Please select your language</p>
                  <div class="head-tou-1-0" @click="gotoThisPath('/')">
                    <img class="head-tou-1-1" src="../img/香港.png" alt="" />
                    <div class="head-tou-1-div">&nbsp;中國香港特別行政區</div>
                    <div class="head-tou-1-div">&nbsp;繁體中文</div>
                  </div>
                  <div
                    class="head-tou-1-0 English"
                    @click="gotoThisPath('/zh-en')"
                  >
                    <img class="head-tou-1-2" src="../img/香港.png" alt="" />
                    <div class="head-tou-2-div">
                      &nbsp;Hong Kong S.A.R. of China
                    </div>
                    <div class="head-tou-2-div">&nbsp;Hong Kong English</div>
                  </div>
                  <div class="head-tou-1-0 Macao" @click="gotoThisPath('/zh-mo')">
                    <img class="head-tou-1-1" src="../img/mo.png" alt="" />
                    <div class="head-tou-1-div">&nbsp;中國澳门特別行政區</div>
                    <div class="head-tou-1-div">&nbsp;繁體中文</div>
                  </div>
                </div>
              </el-dialog> -->
            <!-- </div> -->
          <!-- </div> -->
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "Memberen",

  data() {
    return {
      visible: false,
      dialogTableVisible: false,
    };
  },
  methods: {
    jump() {
      this.$router.push("/zh-en");
    },
    gotoThisPath(language) {
      let str = this.$route.path.split("/");
      let path = "";
      if (str.length >= 3) {
        for (let i = 2; i <= str.length - 1; i++) {
          path += "/" + str[i];
        }
      } else {
        path = this.$route.path;
      }
      if (path == "/zh-en" || path == "/zh-mo") {
        path = "";
      }

      if (language == "/") {
        language = "";
      }
      if (language == path && path == "") {
        path = "/";
      }
      // this.$router.push({path: "/" })
      this.$router.push({ path: language + path });
    },
  },
};
</script>
<style scoped>
.container-xl {
  padding: 0;
}
.row {
  margin-left: 0;
  margin-right: 0;
}
.top {
  width: 100%;
  padding: 5px 0;
  background: #00e467;
}
.logo {
  display: flex;
  align-items: center;
}
.logo > a {
  margin-left: 5%;
}
.logo > a > img {
  width: 28px;
  margin-right: 10px;
  margin-bottom: 5px;
}
.logo > h3 {
  width: 72%;
  font-weight: 700;
  font-size: 21px;
  margin: 0;
  cursor: pointer;
}
.head-2 {
  float: right;
  display: flex;
  align-items: center;
}
.head-2 > div {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}
.head-2 > h3 {
  margin: 5px 5px 0 0;
  font-size: 19px;
  font-weight: 700;
}
.head-tou-img {
  width: 35px;
  margin-top: 2px;
}
.el-button {
  padding: 0;
}
.head-tou-1-en {
  height: 220px;
  margin: 0 auto;
}
.head-tou-1-en > p {
  font-size: 32px;
  text-align: center;
  margin-bottom: 30px;
}
.head-tou-1-0 {
  width: 50%;
  height: 70px;
  float: left;
  padding: 5px 5px;
  border-radius: 10px;
}
.head-tou-1-0 > a {
  color: #323e48 !important;
}
.head-tou-1-0:hover {
  -webkit-box-shadow: 0px 0px 10px grey;
  box-shadow: 0px 0px 10px grey;
  -moz-box-shadow: 0px 0px 10px grey;
  -o-box-shadow: 0px 0px 10px grey;
}
.head-tou-1-1 {
  width: 60px;
  height: 60px;
  float: left;
}
.head-tou-1-div {
  margin-top: 9px;
  color: #323e48 !important;
}
.head-tou-1-2 {
  width: 60px;
  height: 60px;
  float: left;
}
.head-tou-2-div {
  margin-top: 9px;
  color: #323e48 !important;
}
.Macao {
  margin-top: 15px;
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

.language_dropdown{
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.08);
  border-radius: 0px 24px 0px 0px;
}

.language_dropdown .el-dropdown-menu__item{
  font-size: 16px;
  font-family: 'Omnium-ExtraBold';
}

.language_dropdown .el-dropdown-menu__item:not(.is-disabled):hover{
  background-color: transparent;
  color: #00E467;
}
@media all and (max-width: 1200px) {
  .el-dialog__wrapper >>> .el-dialog {
    width: 70%;
  }
}
@media all and (max-width: 992px) {
  .logo > h3 {
    width: 70%;
  }
  .el-dialog__wrapper >>> .el-dialog {
    width: 85%;
  }
  .head-tou-1-en > p {
    font-size: 25px;
  }
}
@media all and (max-width: 570px) {
  .logo > h3 {
    width: 60%;
    font-size: 19px;
  }
  .head-tou-1-en {
    height: 320px;
  }
  .English {
    float: left;
    margin-top: 20px;
  }
  .head-tou-1-0 {
    width: 100%;
  }
  .head-tou-1-en > p {
    font-size: 19px;
  }
  .head-tou-1-div {
    margin-top: 7px;
  }
  .head-tou-2-div {
    margin-top: 7px;
  }
  .el-dialog__wrapper >>> .el-dialog {
    width: 90%;
  }
  .Macao {
    margin-top: 20px;
  }
}
</style>
