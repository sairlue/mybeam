<template>
    <div class="hello" id="footer_en">
      <div class="container-xl bottom">
        <div class="row">
          <div class="col-lg-3 chart">
            <img :src="`${footer.footer_logo}`" alt="" />
          </div>
          <div class="col-lg-5 link">
            <h3>Invisible Aligners</h3>
            <router-link to="/"></router-link>
            <div class="process" v-html="footer.menu_en">
              <!-- <div class="correct">
                <ul>
                  <li>
                    <router-link to="/zh-en/invisible"
                      >Invisible Aligners</router-link
                    >
                  </li>
                  <li><router-link to="/zh-en/process">Process</router-link></li>
                  <li><router-link to="/zh-en/sign">Member Space</router-link></li>
                </ul>
              </div>
              <div class="results">
                <ul>
                  <li><router-link to="/zh-en/results">Results</router-link></li>
                  <li><router-link to="/zh-en/about">Pricing</router-link></li>
                  <li><router-link to="/zh-en/problem">FAQ</router-link></li>
                </ul>
              </div>
              <div class="advantage">
                <ul>
                  <li><router-link to="/zh-en/advantage">Advantage</router-link></li>
                  <li><router-link to="/zh-en/about">Contact Us</router-link></li>
                  <li><router-link to="/zh-en/blog">Blog</router-link></li>
                </ul>
              </div> -->
            </div>
          </div>
          <div class="col-lg-4 subscribe">
            <h3>{{footer.subscribe_en}}</h3>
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
                title="Our phone"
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
                title="Our mailbox"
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
                title="Our phone"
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
            <p>{{footer.copy_right_en}}</p>
          </div>
          <div class="col-lg-5 copyright">
            <p><router-link to="/zh-en/terms">{{footer.terms_en}} </router-link></p>
          </div>
          <div class="col-lg-4 copyright">
            <p><router-link to="/zh-en/statement">{{footer.privacy_en}} </router-link></p>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { saveActiveCamapign } from "@/api/outpatient";
  import { getFooter } from "@/api/outpatient";
  
  export default {
    name: "Bottomen",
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
            message: "Please enter email address",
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
              message: "Please fill in the correct email",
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
  #footer_en .bottom {
    /* margin-top: 50px; */
    padding-bottom: 70px;
    padding-top: 20px;
    border-radius: 0 200px 0 0;
    background-color: #323f48;
  }
  #footer_en .chart {
    margin-top: 50px;
    text-align: center;
    padding-left: 12px;
    padding-right: 12px;
  }
  #footer_en .chart > img {
    width: 44%;
  }
  #footer_en .link {
    padding: 50px 0 0 0;
    color: #00e467;
  }
  #footer_en .process {
    display: flex;
    align-items: center;
  }
  #footer_en .correct > ul > li {
    margin-bottom: 10px;
  }
  
  #footer_en .results {
    margin-left: 15%;
  }
  
  #footer_en .results > ul > li {
    margin-bottom: 10px;
  }
  #footer_en .correct > ul > li > a,
  #footer_en .results > ul > li > a,
  #footer_en .advantage > ul > li > a {
    color: #00e467 !important;
    font-size: 20px;
  }
  #footer_en .advantage > ul > li {
    margin-bottom: 10px;
  }
  #footer_en .advantage {
    margin-left: 15%;
  }
  #footer_en .subscribe {
    margin-top: 50px;
    text-align: center;
    border-radius: 0 200px 0 0;
    padding-left: 12px;
    padding-right: 12px;
  }
  #footer_en .subscribe > h3 {
    color: #fff;
    font-size: 20px;
    text-align: left;
    padding-left: 2rem;
  }
  #footer_en .mail > img {
    width: 25px;
    margin-left: -35px;
  }
  #footer_en .mail > input {
    width: 70%;
    height: 42px;
    border-radius: 20px;
    background-color: rgba(255, 255, 255, 0.2);
    border: none;
    padding-left: 10px;
    color: #ffffff;
  }
  #footer_en .mail::-webkit-input-placeholder {
    /* placeholder颜色  */
    color: #999;
  }
  #footer_en .el-button {
    width: 40px;
    height: 40px;
    border: none;
    padding: 0;
    background-color: #323f48;
    margin: 10px;
  }
  #footer_en .sy-body7-5 > img {
    width: 40px;
    height: 40px;
  }
  #footer_en .sy-body7-8 > a > img {
    width: 40px;
    height: 40px;
  }
  #footer_en .copyright > p {
    margin-top: 30px;
    text-align: center;
    color: #fff;
  }
  #footer_en .copyright > p > a {
    margin-top: 30px;
    color: #fff !important;
  }
  /* #footer .row > *,
  #footer_en .row > * {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  } */
  #footer_en h2,
  #footer_en h3,
  #footer_en h4,
  #footer_en h5,
  #footer_en button,
  #footer_en a {
    font-family: "Omnium-ExtraBold";
  }
  #footer_en p,
  #footer_en span,
  #footer_en div {
    font-family: "Comfortaa-Bold";
  }
  @media (max-width: 1281px){
    #footer_en .subscribe{
      text-align: left;
    }
  
    #footer_en .subscribe > .mail{
      padding-left: 2.5rem;
    }
  }
  @media all and (max-width: 1200px) {
    #footer_en .bottom {
      border-radius: 0;
    }
  }
  @media all and (max-width: 1115px) {
    #footer_en .advantage {
      margin-left: 1%;
    }
    #footer_en .results {
      margin-left: 1%;
    }
    #footer_en .subscribe{
      text-align: center;
    }
    #footer_en .subscribe > .mail{
      padding-left: 0;
    }
    #footer_en .process{
      justify-content: space-between;
    }
  }
  @media all and (max-width: 992px) {
    #footer_en .bottom {
      border-radius: 0;
    }
    #footer_en .chart > img {
      width: 35%;
    }
    #footer_en .mail > input {
      width: 70%;
    }
    #footer_en .link {
      padding-left: 20%;
    }
    #footer_en .chart > img {
      width: 20%;
    }
    #footer_en .process{
      justify-content: unset;
    }
    #footer_en .advantage,
    #footer_en .results {
      margin-left: 10%;
    }
    #footer_en .subscribe > h3{
      padding-left: 0;
      text-align: center;
    }
  }
  @media all and (max-width: 770px) {
  }
  
  @media all and (max-width: 575px) {
    #footer_en .link {
      padding: 0 2%;
    }
  
    #footer_en .chart > img {
      width: 25%;
    }
    #footer_en .mail > input {
      width: 80%;
      margin-bottom: 15px;
    }
    #footer_en .entrance {
      margin-bottom: 10px;
    }
    #footer_en .copyright > p {
      margin: 10px 0 10px 0;
    }
    #footer_en .correct > ul > li > a, 
    #footer_en .results > ul > li > a,
    #footer_en .advantage > ul > li > a {
      color: #fff !important;
      font-size: 16px;
    }
    #footer_en .subscribe > h3{
      font-size: 16px;
    }
    #footer_en .correct {
      margin-left: 2%;
    }
    #footer_en .results {
      margin-left: 8%;
    }
    #footer_en .advantage {
      margin-left: 12%;
    }
    #footer_en .link > h3 {
      text-align: center;
      margin-bottom: 40px;
    }
  }
  </style>
  