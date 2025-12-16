<template>
    <div class="container-xl fixed-top">
      <nav class="navbar navbar-expand-xl navbar-dark">
        <!-- Brand -->
        <router-link to="/" class="navbar-brand logo"
        ><img src="../img/xinglogo.png" alt=""
        /></router-link>
  
        <!-- Toggler/collapsibe Button -->
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#collapsibleNavbar">
          <span class="navbar-toggler-icon"></span>
        </button>
  
        <!-- Navbar links -->
        <div class="collapse navbar-collapse" id="collapsibleNavbar">
          <ul class="navbar-nav">
            <li class="nav-item">
              <router-link to="/advantage" class="nav-link">be@me優勢</router-link>
            </li>
            <li class="nav-item">          
            <el-dropdown class="nav-link">
              <el-button type="text">
                <router-link to="/invisible" class="dropdown_text">關於隱形矯正<i class="el-icon-arrow-down el-icon--right"></i></router-link>
              </el-button>
              <el-dropdown-menu slot="dropdown" class="dropdown_list">
                <el-dropdown-item><router-link to="/process">矯正前後</router-link></el-dropdown-item>
                <el-dropdown-item><router-link to="/results">療程步驟</router-link></el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown> 
              <!-- <router-link to="/zh-mo/invisible" class="nav-link">關於隱形矯正</router-link> -->
            </li>
            <li class="nav-item">
              <router-link to="/about" class="nav-link">地點</router-link>
            </li>
            <!-- <li class="nav-item">
              <router-link to="/periphery" class="nav-link">周邊產品</router-link>
            </li> -->
            <li class="nav-item">
              <router-link to="/blog" class="nav-link">Blog</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/problem" class="nav-link">常見問題</router-link>
            </li>
          </ul>
          <div class="head-tou-0 navbar-brand" style="float: right">
            <router-link to="/questionnaire"
            >
              <button class="head-tou2" style="color: #323e48">
                我適合嗎 ?
              </button>
            </router-link
            >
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
            
            <el-dropdown>
              <el-button type="text">
                <h4 class="dropdown_text language">語言<i class="el-icon-arrow-down el-icon--right"></i></h4>
              </el-button>
              <el-dropdown-menu slot="dropdown" class="dropdown_list">
                <el-dropdown-item @click.native="gotoThisPath('/')">繁體中文</el-dropdown-item>
                <el-dropdown-item @click.native="gotoThisPath('/zh-en')">English</el-dropdown-item>
                <!-- <el-dropdown-item @click.native="gotoThisPath('/zh-mo')">繁體中文</el-dropdown-item>  -->
              </el-dropdown-menu>
            </el-dropdown> 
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
        let str = this.$route.path.split('/')
        let path=""
        if(str.length >= 3){
          for (let i = 1; i <= str.length -1; i++) {
            path += '/' + str[i]
          }
        }else {
          path=this.$route.path
        }
        if(path=='/zh-en'|| path=='/zh-mo'){
          path=""
        }
        if(language=='/'){
          language=""
        }
        if(language==path && path==""){
          path="/"
        }
        // this.$router.push({path: "/" })
        this.$router.push({path: language + path})
      },
    },
  };
  </script>
  
  
  <style scoped>
  a:hover,
  .dropdown_text:hover .el-icon-arrow-down,
  .dropdown_text:hover {
    color: #00e567 !important;
  }
  
  .fixed-top {
    background-color: #ffffff;
  }
  
  .navbar-nav {
    padding-left: 10px;
  }
  
  .nav-item{
    display: flex;
    align-items: center;
  }
  
  .head-tou-0 {
    margin-left: 12%;
  }
  
  .logo {
    margin-right: 5%;
  }
  
  .logo > img {
    margin-left: 30px;
  }
  
  .Sign {
    float: left;
    margin-right: 24px;
    display: flex;
    align-items: center;
    margin-top: 5px;
  }
  
  .container-xl .navbar-expand-xl .navbar-collapse{
    justify-content: space-between;
    padding-right: 2rem;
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
  
  .dropdown_text {
    font-size: 16px;
    color: #323e48;
  }
  
  .dropdown_text.language {
    float: right;
    margin: 10px 10px 0 5px;
  }
  
  .head-tou2 {
    font-size: 16px;
    border: none;
    cursor: pointer;
    padding: 10px 0;
    margin: 0 0px 0 14px;
    float: right;
    width: 118px;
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
  button,
  .Sign span {
    font-family: "GenSenMaruGothicTW-Bold";
  }
  
  p,
  span,
  div,
  a {
    font-family: "GenSenMaruGothicTW-Regular";
  }
  
  .dropdown_list{
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.08);
    border-radius: 0px 24px 0px 0px;
  }
  
  .dropdown_list .el-dropdown-menu__item{
    font-size: 16px;
    font-family: 'Omnium-ExtraBold';
  }
  
  .dropdown_list .el-dropdown-menu__item:not(.is-disabled):hover{
    background-color: transparent;
    color: #00E467;
  }
  
  .toggle-button{
    display: none;
  }
  
  @media all and (max-width: 1450px) {
    /* .head-tou-0 {
      margin-left: 0;
    } */
  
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
  
  @media (max-width: 1400px){
    .head-tou-0{
      margin-left: 30px;
    }
  }
  
  @media all and (max-width: 1200px) {
    .logo > img {
      margin-left: 20px;
    }
    .el-dialog__wrapper >>> .el-dialog {
      width: 70%;
    }
  
    .head-tou-0{
      float: left!important;
    }
  }
  
  @media all and (max-width: 1199px) {
  .toggle-button{
    display: block;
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
      margin-left: 0!important;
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
  
      margin-right: 24px;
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
  
    .dropdown_text.language {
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
  
    .dropdown_text.language {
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
  
  @media (max-width: 376px){
    .container-xl .navbar-expand-xl .navbar-collapse{
      padding-right: 1rem;
    }
    
    .head-tou-0{
      float: left;
    }
    .head-tou-0{
      float: left;
    }
    .head-tou-0 > div{
      margin-right: 12px;
    }
    .el-button{
      float: left;
    }
  
    .Sign{
      padding-left: 12px;
    }
  
    .dropdown_text.language{
      padding-left: 9px;
    }
  
    .head-tou-0 > div{
      margin-right: 10px;
    }
  }
  
  @media (max-width: 349px){
    .head-tou2{
      margin: 0 0 0 6px;
    }
  
    .head-tou-0 > div{
      margin-right: 0;
    }
  
    .Sign{
      margin-left: 5px;
    }
  }
  
  @media (max-width: 325px){
    .dropdown_text.language{
      padding-left: 0;
    }
  }
  </style>
  