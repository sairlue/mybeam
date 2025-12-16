<template>
    <div class="hello" id="footer">
      <div class="container-xl bottom">
        <div class="row">
          <div class="col-lg-3 chart">
            <img :src="`${footer.footer_logo}`" alt="" />
          </div>
          <div class="col-lg-5 link">
            <h3>隱形牙套療程</h3>
            <router-link to="/"></router-link>
            <div class="process" v-html="footer.menu_tc">
              <!-- <div class="correct">
                <ul>
                  <li>
                    <router-link to="/invisible">什麼是隱形矯正？</router-link>
                  </li>
                  <li><router-link to="/process">矯正過程</router-link></li>
                  <li><router-link to="/sign">會員專區</router-link></li>
                </ul>
              </div>
              <div class="results">
                <ul>
                  <li><router-link to="/results">成效</router-link></li>
                  <li><router-link to="/about">點擊預約</router-link></li>
                  <li><router-link to="/problem">常見問題</router-link></li>
                </ul>
              </div>
              <div class="advantage">
                <ul>
                  <li><router-link to="/advantage">優勢</router-link></li>
                  <li><router-link to="/about">聯絡門診</router-link></li>
                  <li><router-link to="/periphery">周邊產品</router-link></li>
                </ul>
              </div> -->
            </div>
          </div>
          <div class="col-lg-4 subscribe">
            <h3>{{footer.subscribe_tc}}</h3>
            <div class="mail">
              <input
                class="sy-body7-input"
                type="text"
                placeholder="example@email.com"
                v-model="mail"
              />
              <img
                @click="sig"
                class="sy-body7-img"
                src="../img/邮箱.png"
                alt=""
              />
            </div>
            <div class="entrance">
              <el-popover
                placement="bottom"
                title="我們的電話號碼"
                width="150"
                trigger="hover"
                content="68133348"
              >
                <el-button slot="reference">
                  <div class="sy-body7-5">
                    <img src="../img/icons@2x.png" alt="" />
                  </div> </el-button
              ></el-popover>
              <el-popover
                placement="bottom"
                title="我們的電郵"
                width="150"
                trigger="hover"
                content="hello@mybeame.com"
              >
                <el-button slot="reference">
                  <div class="sy-body7-5">
                    <img src="../img/icons_2@2x.png" alt="" />
                  </div> </el-button></el-popover
              ><el-popover
                placement="bottom"
                title="我們的電話號碼"
                width="150"
                trigger="hover"
                content="68133348"
              >
                <el-button slot="reference">
                  <div class="sy-body7-5">
                    <img src="../img/icons_1@2x.png" alt="" />
                  </div> </el-button
              ></el-popover>
              <el-button slot="reference">
                <div class="sy-body7-8">
                  <a target="_blank" href="https://www.instagram.com/my_beame/">
                    <img src="../img/icons_3@2x.png" alt=""
                  /></a>
                </div>
              </el-button>
              <el-button slot="reference">
                <div class="sy-body7-8">
                  <a target="_blank" href="https://www.facebook.com/mybeame">
                    <img src="../img/Group7166.png" alt=""
                  /></a>
                </div>
              </el-button>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-lg-3 copyright">
            <p>{{footer.copy_right_tc}}</p>
          </div>
          <div class="col-lg-5 copyright">
            <p><router-link to="/terms">{{footer.terms_tc}} </router-link></p>
          </div>
          <div class="col-lg-4 copyright">
            <p><router-link to="/statement">{{footer.privacy_tc}} </router-link></p>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { saveActiveCamapign } from "@/api/outpatient";
  import { getFooter } from "@/api/outpatient";
  
  export default {
    name: "Bottom",
    data() {
      return {
        mail: "",
        uresData: {},
        footer: {},
      };
    },
    methods: {
      //发送邮箱事件
      sig() {
        if (this.mail == "") {
          this.$message({
            message: "請輸入電郵",
            type: "warning",
          });
          return;
        }else {
          if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(this.mail)) {
            
            this.subData = Object.assign(this.uresData);
            var uresData = {
              mail: this.mail,
            };
  
           //发送邮箱请求
            saveActiveCamapign(uresData).then((res) => {
              console.log(res);
              if (res.code == 200) {
                this.$alert("Sent successfully", {
                  confirmButtonText: "Sure",
                });
              }
            });
            
            
          } else {
            this.$message({
              message: "請填寫正確電郵",
              type: "warning",
            });
            
          }
        }
  
      },
    },
    mounted() {
  
      getFooter().then((res) => {
        console.log(res);
        if(res.code == 200) {
          this.footer = res.data;
        }
      });
  
    },
  
  };
  </script>
  
  
  <style>
  #footer .container-xl.bottom {
    /* margin-top: 50px; */
    padding-bottom: 70px;
    padding-top: 20px;
    border-radius: 0 200px 0 0;
    background-color: #323f48;
  }
  #footer .chart {
    margin-top: 50px;
    text-align: center;
    padding-left: 12px;
    padding-right: 12px;
  }
  #footer .chart > img {
    width: 44%;
  }
  #footer .link {
    padding: 50px 0 0 0;
    color: #00e467;
  }
  #footer .process {
    display: flex;
    align-items: center;
  }
  #footer .correct > ul > li {
    margin-bottom: 10px;
  }
  
  #footer .results {
    margin-left: 15%;
  }
  
  #footer .results > ul > li {
    margin-bottom: 10px;
  }
  #footer .correct > ul > li > a,
  #footer .results > ul > li > a,
  #footer .advantage > ul > li > a {
    color: #00e467 !important;
    font-size: 20px;
  }
  #footer .advantage > ul > li {
    margin-bottom: 10px;
  }
  #footer .advantage {
    margin-left: 15%;
  }
  #footer .subscribe {
    margin-top: 50px;
    text-align: center;
    border-radius: 0 200px 0 0;
    padding-left: 12px;
    padding-right: 12px;
  }
  #footer .subscribe > h3 {
    color: #fff;
    font-size: 20px;
  }
  #footer .mail > img {
    width: 25px;
    margin-left: -35px;
  }
  #footer .mail > input {
    width: 70%;
    height: 42px;
    border-radius: 20px;
    background-color: rgba(255, 255, 255, 0.2);
    border: none;
    padding-left: 10px;
    color: #ffffff;
  }
  #footer .mail::-webkit-input-placeholder {
    /* placeholder颜色  */
    color: #999;
  }
  #footer .el-button {
    width: 40px;
    height: 40px;
    border: none;
    padding: 0;
    background-color: #323f48;
    margin: 10px;
  }
  #footer .sy-body7-5 > img {
    width: 40px;
    height: 40px;
  }
  #footer .sy-body7-8 > a > img {
    width: 40px;
    height: 40px;
  }
  #footer .copyright > p {
    margin-top: 30px;
    text-align: center;
    color: #fff;
  }
  #footer .copyright > p > a {
    margin-top: 30px;
    color: #fff !important;
  }
  /* #footer .row > *,
  #footer_en .row > * {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  } */
  #footer h2,
  #footer h3,
  #footer h4,
  #footer h5,
  #footer button,
  #footer a {
    font-family: "GenSenMaruGothicTW-Bold";
  }
  #footer p,
  #footer span,
  #footer div {
    font-family: "GenSenMaruGothicTW-Regular";
  }
  @media all and (max-width: 1200px) {
    #footer .container-xl.bottom {
      border-radius: 0;
    }
  }
  @media all and (max-width: 1115px) {
    #footer .advantage {
      margin-left: 1%;
    }
    #footer .results {
      margin-left: 1%;
    }
  
    #footer .process{
      justify-content: space-between;
    }
  }
  @media all and (max-width: 992px) {
    #footer .bottom {
      border-radius: 0;
    }
    #footer .chart > img {
      width: 35%;
    }
    #footer .mail > input {
      width: 70%;
    }
    #footer .link {
      padding-left: 20%;
    }
    #footer .process{
      justify-content: unset;
    }
    #footer .results,
    #footer .advantage {
      margin-left: 10%;
    }
    #footer .chart > img {
      width: 20%;
    }
  }
  @media all and (max-width: 770px) {
  }
  
  @media all and (max-width: 575px) {
    #footer .link {
      padding-left: 6%;
    }
  
    #footer .chart > img {
      width: 25%;
    }
    #footer .mail > input {
      width: 80%;
      margin-bottom: 15px;
    }
    #footer .entrance {
      margin-bottom: 10px;
    }
    #footer .copyright > p {
      margin: 10px 0 10px 0;
    }
    #footer .correct > ul > li > a,
    #footer .results > ul > li > a,
    #footer .advantage > ul > li > a {
      color: #fff !important;
      font-size: 16px;
    }
    #footer .subscribe > h3{
      font-size: 16px;
    }
    #footer .correct {
      margin-left: 2%;
    }
    #footer .results {
      margin-left: 8%;
    }
    #footer .advantage {
      margin-left: 12%;
    }
    #footer .link > h3 {
      text-align: center;
      margin-bottom: 40px;
    }
  }
  </style>
  