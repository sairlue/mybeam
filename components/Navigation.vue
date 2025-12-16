<template>
  <div class="container-xl fixed-top">
    <nav class="navbar navbar-expand-xxl navbar-dark">
      <!-- Brand -->
      <router-link to="/" class="navbar-brand logo"
      ><img src="../img/xinglogo.png" alt=""
      /></router-link>

      <!-- Toggler/collapsibe Button -->
      <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#collapsibleNavbar"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <!-- Navbar links -->
      <div class="collapse navbar-collapse" id="collapsibleNavbar">
        <ul class="navbar-nav">
          <li class="nav-item">
            <router-link to="/about" class="nav-link">預約門店</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/trim" class="nav-link">全瓷美白牙貼</router-link>
          </li>
          <!-- <li class="nav-item">
            <router-link to="/advantage" class="nav-link">優勢</router-link>
          </li> -->
          <li class="nav-item">
            <!-- <router-link to="/invisible" class="nav-link">什麼是隱形矯正 ？</router-link> -->
            <div class="dropdown">
            <a class="nav-link dropdown-toggle" data-bs-toggle="dropdown" href="#">隱形牙套矯正</a>
            <div class="dropdown-menu">
              <router-link to="/advantage" class="dropdown-item">優勢</router-link>
              <router-link to="/process" class="dropdown-item">矯正過程</router-link>
              <router-link to="/results" class="dropdown-item">成效</router-link>
            </div>
           </div>
          </li>
          <!-- <li class="nav-item">
            <router-link to="/process" class="nav-link">矯正過程</router-link>
          </li> -->
          <li class="nav-item">
            <router-link to="/DentalImplant" class="nav-link">微創植牙</router-link>
          </li>        
          <li class="nav-item">
            <router-link to="/periphery" class="nav-link">周邊產品</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/blog" class="nav-link">Blog</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/problem" class="nav-link">常見問題</router-link>
          </li>
        </ul>
        <div class="head-tou-0 navbar-brand" style="float: right">
          <router-link to="/about"
          >
            <button class="head-tou2" style="color: #323e48">
              預約口腔掃描
            </button>
          </router-link
          >
          <!-- <el-button type="text" @click="dialogTableVisible = true"
          ><img class="head-tou-1" src="@/img/香港.png" alt=""/>
            <h4 class="language" style="font-family: GenSenMaruGothicTW-Regular">
              語言
            </h4>
          </el-button>

          <el-dialog :append-to-body="true" :visible.sync="dialogTableVisible">
            <div class="head-tou-1-en">
              <p>請選擇你的語言</p>
              <div class="head-tou-1-0" @click="gotoThisPath('/')">
               <img class="head-tou-1-1" src="../img/香港.png" alt=""/>
                  <div class="head-tou-1-div">&nbsp;香港特別行政區</div>
                  <div class="head-tou-1-div">&nbsp;繁體中文</div>
              </div>

              <div class="head-tou-1-0" @click="gotoThisPath('/zh-en')">

                <img class="head-tou-1-2" src="../img/香港.png" alt=""/>
                  <div class="head-tou-2-div">
                    &nbsp;Hong Kong S.A.R. of China
                  </div>
                  <div class="head-tou-2-div">&nbsp;Hong Kong English</div>

              </div> -->
              <!-- <div class="head-tou-1-0" @click="gotoThisPath('/zh-mo')">

                <img class="head-tou-1-1" src="../img/mo.png" alt=""/>
                  <div class="head-tou-1-div">&nbsp;澳门特別行政區</div>
                  <div class="head-tou-1-div">&nbsp;繁體中文</div>

              </div> -->

            <!-- </div>
          </el-dialog> -->

          <div class="Sign" v-if="data == null">
            <router-link to="/sign" v-if="data == null"
            ><img src="../img/my account2x.png" alt=""
            /></router-link>
            <router-link to="/sign"><span>會員登錄</span></router-link>
          </div>
          <div class="Sign" v-if="data != null">
            <router-link to="/personal" v-if="data != null"
            ><img src="../img/my account2x.png" alt=""
            /></router-link>
            <router-link to="/personal"><span>會員中心</span></router-link>
          </div>
        </div>
      </div>
      <div class="head-tou-0_2 navbar-brand" style="float: right">
          <router-link to="/about"
          >
            <button class="head-tou2" style="color: #323e48">
               預約口腔掃描
            </button>
          </router-link>

          <el-dropdown v-if="this.$route.path != '/blog'">
            <el-button type="text">
              <h4 class="language">語言<i class="el-icon-arrow-down el-icon--right"></i></h4>
            </el-button>
            <el-dropdown-menu slot="dropdown" class="language_dropdown">
              <el-dropdown-item @click.native="gotoThisPath('/zh-en')">English</el-dropdown-item>
              <el-dropdown-item @click.native="gotoThisPath('/')">繁體中文</el-dropdown-item> 
            </el-dropdown-menu>
          </el-dropdown>
          <!-- <el-button type="text" @click="dialogTableVisible = true"
          ><img class="head-tou-1" src="@/img/香港.png" alt=""/>
            <h4 class="language" style="font-family: GenSenMaruGothicTW-Regular">
              語言
            </h4>
          </el-button> -->

          <!-- <el-dialog :append-to-body="true" :visible.sync="dialogTableVisible">
            <div class="head-tou-1-en">
              <p>請選擇你的語言</p>
              <div class="head-tou-1-0" @click="gotoThisPath('/')">
               <img class="head-tou-1-1" src="../img/香港.png" alt=""/>
                  <div class="head-tou-1-div">&nbsp;香港特別行政區</div>
                  <div class="head-tou-1-div">&nbsp;繁體中文</div>
              </div>

              <div class="head-tou-1-0" @click="gotoThisPath('/zh-en')">

                <img class="head-tou-1-2" src="../img/香港.png" alt=""/>
                  <div class="head-tou-2-div">
                    &nbsp;Hong Kong S.A.R. of China
                  </div>
                  <div class="head-tou-2-div">&nbsp;Hong Kong English</div>

              </div>
              <div class="head-tou-1-0" @click="gotoThisPath('/zh-mo')">

                <img class="head-tou-1-1" src="../img/mo.png" alt=""/>
                  <div class="head-tou-1-div">&nbsp;澳门特別行政區</div>
                  <div class="head-tou-1-div">&nbsp;繁體中文</div>

              </div>

            </div>
          </el-dialog> -->

          <div class="Sign" v-if="data == null">
            <router-link to="/sign" v-if="data == null"
            ><img src="../img/my account2x.png" alt=""
            /></router-link>
            <router-link to="/sign"><span>會員登錄</span></router-link>
          </div>
          <div class="Sign" v-if="data != null">
            <router-link to="/personal" v-if="data != null"
            ><img src="../img/my account2x.png" alt=""
            /></router-link>
            <router-link to="/personal"><span>會員中心</span></router-link>
          </div>
      </div>
    </nav>
  </div>
</template>



<script>
export default {
  name: "Navigation",
  data() {
    return {
      visible: false,
      data: [{}],
      dialogTableVisible: false,
    };
  },

  mounted() {
    this.data = JSON.parse(localStorage.getItem("data"));
  },
  methods: {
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
a:hover {
  color: #00e567 !important;
}

.fixed-top {
  background-color: #ffffff;
}
.navbar-expand-xxl .navbar-nav .nav-link {
  padding-right: 15px;
}
.navbar-nav {
  padding-left: 10px;
}

.head-tou-0 {
  margin-left: 4%;
  display: none;
}
.head-tou-0_2 {
  margin-left: 4%;
}

.logo {
  margin-right: 3%;
}

.logo > img {
  margin-left: 30px;
}

.Sign {
  float: right;
  margin-right: 24px;
  display: flex;
  align-items: center;
  margin-top: 5px;
}

.Sign > a > span {
  font-size: 16px;
  margin-top: 5px;
}

.Sign > a > img {
  /* margin-top: 5px; */
  width: 32px;
  height: 32px;
}

.head-tou-1 {
  width: 35px;
  height: 35px;
  margin-top: 2px;
}

.head-tou-1-1 {
  width: 60px;
  height: 60px;
  /* margin-left: 8px; */
  float: left;
}

.el-popper {
  min-width: 70px;
}

.head-tou-1-2 {
  width: 60px;
  height: 60px;
  float: left;
  /* margin-top: 5px; */
}

.head-tou li:nth-child(1) {
  margin: 10px 0px 20px 60px;
}

.head-tou li:nth-child(2) {
  margin-left: 90px;
}

.head-tou2 {
  font-size: 18px;
  border: none;
  cursor: pointer;
  padding: 10px 0;
  margin: 0 0px 0 14px;
  float: right;
  width: 130px;
  height: 44px;
  background: #00e467;
  border-radius: 0px 20px 0px 0px;
  color: #323e48 !important;
  font-weight: 600;
}

.head-tou-1-en {
  width: 600px;
  height: 260px;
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
  /* margin-left: 100px; */
  /* margin-right: 50px; */
  padding: 5px 5px;
  border-radius: 10px;
  margin-top: 10px;
}

.head-tou-1-div {
  margin-top: 9px;
  color: #323e48 !important;
}

.head-tou-2-div {
  margin-top: 9px;
  color: #323e48 !important;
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

.language {
  float: right;
  margin: 10px 10px 0 5px;
  font-size: 18px;
  color: #323e48;
}

.el-button {
  float: right;
  padding: 0 0;
}

.el-dialog__headerbtn {
  font-size: 40px;
}

.el-dialog__headerbtn .el-dialog__close {
  color: #00e567;
}

.el-dialog__wrapper >>> .el-dialog {
  border: radius 10px;
}

h2,
h3,
h4,
h5,
button {
  font-family: "GenSenMaruGothicTW-Bold";
}

p,
span,
div,
a {
  font-family: "GenSenMaruGothicTW-Regular";
}

@media all and (max-width: 1450px) {
  .head-tou-0 {
    margin-left: 0;
  }

  .logo > img {
    margin-left: 0;
  }

  .navbar-dark .navbar-toggler-icon {
    background-image: url(../img/buttonicon2x.png);
  }
  .el-dialog__wrapper >>> .el-dialog {
    width: 60%;
  }
}
@media all and (max-width: 1400px) {
  .head-tou-0 {
    display: block;
  }
  .head-tou-0_2 {
    display: none;
  }
}
@media all and (max-width: 1200px) {
  .logo > img {
    margin-left: 20px;
  }
  .el-dialog__wrapper >>> .el-dialog {
    width: 70%;
  }
}

@media all and (max-width: 1150px) {
  .logo {
    margin-right: 0;
  }

  .navbar-dark .navbar-toggler-icon {
    background-image: url(../img/buttonicon2x.png);
  }
}

@media all and (max-width: 992px) {
  .center {
    width: 760px;
    margin: 0 auto;
  }

  .logo > img {
    width: 140px;
    height: 38px;
  }

  .el-button {
    border: none;
    margin-left: 0;
    padding: 0;
    border-radius: 40px;
  }

  .head-tou-1-div {
    margin-top: 8px;
    color: #323e48 !important;
  }

  .head-tou-2-div {
    margin-top: 8px;
    color: #323e48 !important;
  }

  .head-tou {
    height: 60px;
    width: 760px;
    margin: 0 auto;
    background-color: #ffffff;
    padding: 20px 0;
  }

  .el-dropdown-link {
    font-size: 16px;
    color: #323e48;
    cursor: pointer;
  }

  .el-dropdown-link:hover {
    color: #00e567;
  }

  .head-tou > ul > li {
    float: left;
    margin: 24px 0px 0 36px;
  }

  .head-tou2 {
    font-size: 18px;
    border: none;
    cursor: pointer;
    padding: 10px 0;
    margin: 0 20px 0 24px;
    float: right;
    width: 118px;
    height: 44px;
    background: #00e467;
    border-radius: 0px 20px 0px 0px;
    color: #323e48 !important;
    font-weight: 600;
  }

  .head-tou > img {
    width: 100px;
  }

  .head-tou-0 {
    padding-top: 10px;
    margin-left: 0;
  }

  .head-tou-0 > div {
    float: right;
    margin-right: 20px;
  }

  .head-tou-0 > a > img {
    margin-top: 7px;
    margin-right: 5px;
    width: 32px;
    height: 32px;
  }

  .head-tou-1 {
    width: 35px;
    height: 35px;
    margin-top: 5px;
  }

  .head-tou-1-1 {
    width: 60px;
    height: 60px;
    float: left;
  }

  .el-popper {
    min-width: 70px;
  }

  .head-tou-1-2 {
    width: 60px;
    height: 60px;
    float: left;
  }

  .head-tou li:nth-child(1) {
    margin: 10px 0px 0px 0px;
  }

  .head-tou li:nth-child(2) {
    margin-left: 0px;
  }

  .head-tou-1-en {
    width: 260px;
    height: 340px;
    margin: 0 auto;
  }

  .head-tou-1-en > p {
    font-size: 32px;
    text-align: center;
    margin-bottom: 30px;
  }

  .head-tou-1-0 {
    width: 100%;
    height: 70px;
    float: left;
    padding: 5px 5px;
    border-radius: 10px;
    margin-top: 10px;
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

  .el-button {
    float: right;
  }

  .el-dialog__headerbtn {
    font-size: 40px;
  }

  .el-dialog__headerbtn .el-dialog__close {
    color: #00e567;
  }

  .el-dialog__wrapper >>> .el-dialog {
    border: radius 10px;
  }

  .language {
    margin: 12px 0 0 5px;
  }
  .el-dialog__wrapper >>> .el-dialog {
    width: 80%;
  }
}

@media all and (max-width: 575px) {
  .head-tou-1-en > p {
    font-size: 19px;
  }

  .head-tou-1-2 {
    width: 45px;
    height: 45px;
  }

  .head-tou-1-1 {
    width: 45px;
    height: 45px;
  }

  .el-dialog__wrapper >>> .el-dialog {
    width: 90%;
  }

  .head-tou-0 {
    margin-left: 0;
  }

  .navbar-brand {
    margin-right: 0;
  }

  .head-tou2 {
    margin: 0 10px 0 10px;
  }

  .logo > img {
    width: 100px;
    height: 28px;
    margin-left: 20px;
  }

  .language {
    margin: 13px 5px 0 5px;
  }

  .Sign {
    margin-top: 3px;
  }

  .Sign > a {
    margin-top: 5px;
  }

  .Sign > a > img {
    margin-top: 0;
  }

  .navbar {
    padding: 0;
  }

  .head-tou-1-div {
    margin-top: 4px;
    color: #323e48 !important;
  }

  .head-tou-2-div {
    margin-top: 4px;
    color: #323e48 !important;
  }
}
</style>
