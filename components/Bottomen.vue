<template>
  <div class="hello">
    <div class="container-xl bottom">
      <div class="row">
        <div class="col-lg-4 chart">
          <img src="../img/a.png" alt="" />
        </div>
        <div class="col-lg-4 link">
          <h3>Invisible Aligners</h3>
          <router-link to="/"></router-link>
          <div class="process">
            <div class="correct">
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
                <li>
                  <router-link to="/zh-en/testFour">Evaluation</router-link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="col-lg-4 subscribe">
          <h3>Follow be@me for our latest updates</h3>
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
        <div class="col-lg-4 copyright">
          <p>© 2023 be@me All rights reserved</p>
        </div>
        <div class="col-lg-4 copyright">
          <p><router-link to="/zh-en/terms">Terms and Conditions </router-link></p>
        </div>
        <div class="col-lg-4 copyright">
          <p><router-link to="/zh-en/statement">Privacy Policy </router-link></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { addMail } from "@/api/outpatient";
export default {
  name: "Bottomen",
  data() {
    return {
      mail: "",
      uresData: {},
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
      }

      this.subData = Object.assign(this.uresData);
      var uresData = {
        mail: this.mail,
      };
      //发送邮箱请求
      addMail(uresData).then((res) => {
        if (res.code == 200) {
          this.$alert("Sent successfully", {
            confirmButtonText: "Sure",
          });
        }
      });
    },
  },
};
</script>


<style scoped>
.bottom {
  /* margin-top: 50px; */
  padding-bottom: 70px;
  padding-top: 20px;
  border-radius: 0 200px 0 0;
  background-color: #323f48;
}
.chart {
  margin-top: 50px;
  text-align: center;
}
.chart > img {
  width: 30%;
}
.link {
  padding: 50px 0 0 0;
  color: #00e467;
}
.process {
  display: flex;
  align-items: center;
}
.correct > ul > li {
  margin-bottom: 10px;
}

.results {
  margin-left: 15%;
}

.results > ul > li {
  margin-bottom: 10px;
}
.correct > ul > li > a {
  color: #00e467 !important;
}
.results > ul > li > a {
  color: #00e467 !important;
}
.advantage > ul > li > a {
  color: #00e467 !important;
}
.advantage > ul > li {
  margin-bottom: 10px;
}
.advantage {
  margin-left: 15%;
}
.subscribe {
  margin-top: 50px;
  text-align: center;
  border-radius: 0 200px 0 0;
}
.subscribe > h3 {
  color: #fff;
  font-size: 17px;
}
.mail > img {
  width: 25px;
  margin-left: -35px;
}
.mail > input {
  width: 70%;
  height: 42px;
  border-radius: 20px;
  background-color: rgba(255, 255, 255, 0.2);
  border: none;
  padding-left: 10px;
  color: #ffffff;
}
.mail::-webkit-input-placeholder {
  /* placeholder颜色  */
  color: #999;
}
.el-button {
  width: 40px;
  height: 40px;
  border: none;
  padding: 0;
  background-color: #323f48;
  margin: 10px;
}
.sy-body7-5 > img {
  width: 40px;
  height: 40px;
}
.sy-body7-8 > a > img {
  width: 40px;
  height: 40px;
}
.copyright > p {
  margin-top: 30px;
  text-align: center;
  color: #fff;
}
.copyright > p > a {
  margin-top: 30px;
  color: #fff !important;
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
@media all and (max-width: 1200px) {
  .bottom {
    border-radius: 0;
  }
}
@media all and (max-width: 1115px) {
  .advantage {
    margin-left: 1%;
  }
  .results {
    margin-left: 1%;
  }
}
@media all and (max-width: 992px) {
  .bottom {
    border-radius: 0;
  }
  .chart > img {
    width: 35%;
  }
  .mail > input {
    width: 70%;
  }
  .link {
    padding-left: 20%!important;
  }
  .chart > img {
    width: 20%;
  }
  .advantage {
    margin-left: 10%;
  }
  .results {
    margin-left: 10%;
  }
}
@media all and (max-width: 770px) {
}

@media all and (max-width: 575px) {
  .link {
    padding: 0 2%!important;
  }

  .chart > img {
    width: 25%;
  }
  .mail > input {
    width: 80%;
    margin-bottom: 15px;
  }
  .entrance {
    margin-bottom: 10px;
  }
  .copyright > p {
    margin: 10px 0 10px 0;
  }
  .correct > ul > li > a {
    color: #fff !important;
  }
  .correct {
    margin-left: 2%;
  }
  .results {
    margin-left: 8%;
  }
  .advantage {
    margin-left: 12%;
  }
  .results > ul > li > a {
    color: #fff !important;
  }
  .advantage > ul > li > a {
    color: #fff !important;
  }
  .link > h3 {
    text-align: center;
    margin-bottom: 40px;
  }
}
</style>
