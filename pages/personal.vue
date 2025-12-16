<template>
  <div class="beame_personal">
    <!-- 会员头部封装 -->
    <Member></Member>

    <div class="container-xl">
      <div class="row">
        <div class="col-lg-4">
          <div class="file">
            <router-link to="/edit"
              ><button class="edit">編輯</button></router-link
            >
            <div class="icon">
              <img v-if="icon" :src="icon" />
              <img v-else="icon" src="../img/Frame22.png" />
              <div class="name">
                <h4>
                  {{ data.userName }}
                </h4>
                <p>{{ data.firstTime }}&emsp;</p>
              </div>
            </div>
            <div class="data">
              <span>電話</span>&emsp;&emsp;<span>{{ data.phone }}</span>
              <el-divider></el-divider>
              <span>電郵</span>&emsp;&emsp;<span>{{ data.mail }}</span>
              <el-divider></el-divider>
              <span>地址</span>&emsp;&emsp;<span>
                {{ data.address }}
              </span>
            </div>
            <div class="Change">
              <router-link to="/change">更改密碼</router-link>
              <p @click="eliminate">退出</p>
            </div>
            <div class="personal">
              <h3>個人檔案</h3>
            </div>
          </div>
          <div class="Start">
            <h4>第一次帶牙套時間</h4>
            <div>          
              <button class="edit_time">
                <el-date-picker
                  @change="change1($event)"
                  v-model="value1" 
                  type="date"
                  placeholder="編輯"
                  format="yyyy - MM - dd "
                  value-format="yyyy-MM-dd"
                >
                </el-date-picker>
              </button>
            </div>
            <span class="Start_upper">上牙齒</span> <span>進度({{data.upPicCount}})</span>
            <p>最近一次  <span v-if="bracesTime.added_date">{{bracesTime.added_date}}</span></p>
            <el-divider></el-divider>
            <span class="Start_lower">下牙齒</span> <span>進度({{data.downPicCount}})</span>
            <p>最近一次  <span v-if="bracesTime.added_date">{{bracesTime.added_date}}</span></p>
            <el-divider></el-divider>          
            <div class="time">
              <h3>牙齒記錄</h3>
            </div>
          </div>
        </div>
        <div class="col-lg-8">
          <div class="schedule">
            <h2>我的矯正進度</h2>
            <h4>上傳牙齒記錄</h4>
            <div class="Record">
              <div class="upload">
                <el-upload
                  :headers="myHeaders"
                  class="upload-demo"
                  action="https://p201.visibleone.io/api/correction/uploadCorrectionProgress"
                  :show-file-list="false"
                  drag
                  :data="position1"
                  :on-success="uploadImgSuccess"
                >
                  <i class="el-icon-upload"></i>
                  <div class="el-upload__text">全口牙齒照片</div>
                </el-upload>
              </div>
              
              <div class="upload">
                <el-upload
                  :headers="myHeaders"
                  class="upload-demo"
                  action="https://p201.visibleone.io/api/correction/uploadCorrectionProgress"
                  :show-file-list="false"
                  drag
                  :data="position2"
                  :on-success="uploadImgSuccess"
                >
                  <i class="el-icon-upload"></i>
                  <div class="el-upload__text">下牙齒照片</div>
                </el-upload>
              </div>
              <div class="upload">
                <el-upload
                  :headers="myHeaders"
                  class="upload-demo"
                  action="https://p201.visibleone.io/api/correction/uploadCorrectionProgress"
                  :show-file-list="false"
                  drag
                  :data="position3"
                  :on-success="uploadImgSuccess"
                >
                  <i class="el-icon-upload"></i>
                  <div class="el-upload__text">上牙齒照片</div>
                </el-upload>
              </div>
            </div>
            <el-divider></el-divider>
            <h2>上傳歷史</h2>
            <button @click="Checkall" class="more">查看更多</button>
            <div class="photo_record" v-for="(value, index) in records" :key="index">
              <p class="upload_date">{{ value.added_date }}</p>
              <div class="photo" >
                <img :src="value.front_image" alt="" width="100px"><span   @click="Delete(value.id,value.front_image)" v-show="index ==0" class="delete_2">X</span></img>
              </div>
              <div class="photo" >
                <img :src="value.lower_image" alt="" width="100px"><span   @click="Delete(value.id,value.lower_image)" v-show="index ==0" class="delete_2">X</span></img>
              </div>
              <div class="photo" >
                <img :src="value.upper_image" alt="" width="100px"><span   @click="Delete(value.id,value.upper_image)" v-show="index ==0" class="delete_2">X</span></img>
              </div>
            </div>
            <el-divider></el-divider>
            <button class="history" @click="Obtain">獲取更多歷史</button>
            <div v-for="i in count">
              <div v-for="(pic, count) in picList">
                <div class="delete-time">
                  <h2 style="padding-top: 14px">
                    {{ pic.added_date }}
                  </h2>
                  <span class="delete" @click="DeleteHistory(pic.id)">X</span>
                  <img :src="pic.image" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <ClientIp></ClientIp>
  </div>
</template>
<script>
import { getReserve } from "@/api/outpatient";
import { getUser } from "@/api/outpatient";
import ClientIp from "@/components/ClientIp.vue";
import {
  getCorrectionProgress,
  delCorrectionProgress,
  updateFirstTime,
  getCorrectionProgressSort,
  getCorrectionProgressSortall,
  getLastUploadTimeByPosition,
} from "@/api/outpatient";

import Member from "@/components/Member.vue";

export default {
  head: {
    title: "Beame Clear Aligners - 香港隱形牙套 | 會員專區",
    link: [
      {
        rel: "canonical",
        href: "https://beamealigners.com/personal",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/personal",
        hreflang: "zh-hk",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-en/personal",
        hreflang: "zh-en",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-mo/personal",
        hreflang: "zh-mo",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/personal",
        hreflang: "x-default",
      },
    ],
    meta: [
      {
        name: "title",
        content:
          "Beame Clear Aligners - 香港隱形牙套 | 會員專區",
      },
      {
        name: "description",
        content:
          "Beame會員專區",
      },
    ],
  },
  components: {
    Member,
    ClientIp
  },
  data() {
    return {
      dialogTableVisible: false,
      data: [{}],
      value1: "",
      count: 1,
      counts: 1,
      uresData: {},
      uerRes: [{}],
      icon: "",
      myHeaders: {},
      position1: {},
      position2: {},
      position3: {},
      picList: [],
      userid:0,
      id: "",
      photo:"",
      records: {},
      bracesTime: {},
    };
  },
  mounted() {
    //判断是否登录
    if (JSON.parse(localStorage.getItem("data")) == null) {
      this.$confirm("未登录，请先登录", "提示", {
        confirmButtonText: "确定",
        type: "warning",
      }).then(() => {
        this.$router.push("/sign");
      }).catch(error => {
        this.$router.push("/");
      })
    }
    var data = JSON.parse(localStorage.getItem("data"));
    this.userid = data.user.id;
    var position1 = { "user_id":this.userid, "position":1};
    var position2 = { "user_id":this.userid, "position":2};
    var position3 = { "user_id":this.userid, "position":3};
    let self = this;

    self.position1 = Object.assign(position1, self.position1);
    self.position2 = Object.assign(position2, self.position2);
    self.position3 = Object.assign(position3, self.position3);
    //获取本地数据 请求携带token
    var data = JSON.parse(localStorage.getItem("data"));
    if(data) {
      this.myHeaders.token = data.token;
    
    
      var uresData = {
        phone: null,
      };

      //获取医生诊断
      // getReserve().then((res) => {
      //   if (res.code == 200) {
      //     this.uerRes = res.data;
      //   }
      //   console.log(res.data);
      //   console.log(this.uerRes);
      // });
      this.$root.$refs.loading.start();
      //获取个人信息。回显数据
      getUser().then((res) => {
        this.$root.$refs.loading.finish();
        this.data.userName = res.data.name;
        this.data.phone = res.data.phone;
        this.data.address = res.data.address;
        this.data.mail = res.data.email;
        this.value1 = res.data.updated_at;
        this.data.date = res.data.created_at;
        this.data.downPicCount = res.data.lower_braces;
        this.data.upPicCount = res.data.upper_braces;
        this.data.registrationTime = res.data.created_at;
        if (res.data.icon != "") {
          this.icon = res.data.profile_image;
        }
      });

      //执行获取图片事件
      this.ObtainSort();

      //执行获取最近一次牙套时间事件
      this.recent();

    }
  },

  methods: {
    //编辑带牙套时间
    change1() {
      var uresData = {
        date: this.value1,
      };
      updateFirstTime(uresData).then((res) => {});
    },

    //清除登录数据
    eliminate() {
      localStorage.removeItem("data");
      this.$router.push("/sign");
    },

    //获取历史图片
    Obtain() {
      //矫正进度图片请求
      getCorrectionProgress().then((res) => {
        this.picList = res.data;
        // console.log(res.data);
      });
    },

    //获取图片
    ObtainSort() {
      getCorrectionProgressSort().then((res) => {
        this.records = res.data;
        console.log(res.data);
      });
    },

    //查看更多图片
    Checkall() {
      getCorrectionProgressSortall().then((res) => {
        this.records = res.data;
      });
    },

    //获取最近一次佩戴牙套时间
    recent() {
      getLastUploadTimeByPosition().then((res) => {
        this.bracesTime = res.data;
      });
    },

    //上传矫正图片成功
    uploadImgSuccess(res) {
      if (res.code == 500) {
        this.$message({
          message: "圖片已上傳",
          type: "warning",
        });
      }
      if (res.code == 200) {
        getCorrectionProgressSort().then((res) => {
          this.records = res.data;
        });
        getUser().then((res) => {
          this.data.downPicCount = res.data.lower_braces;
          this.data.upPicCount = res.data.upper_braces;
        });
        getLastUploadTimeByPosition().then((res) => {
          this.bracesTime = res.data;
        });
      }
    },

    //删除图片事件
    Delete(id,photo) {
      this.id = id;
      this.photo = photo;
      var uresData = {
        id: this.id,
        img: this.photo,
      };
      this.$confirm("此操作將删除該照片，是否繼續？", "提示", {
        confirmButtonText: "確定",
        cancelButtonText: " 取消",
        type: "warning",
      }).then(() => {
        delCorrectionProgress(uresData).then((res) => {
          if (res.code == 200) {
            getCorrectionProgressSort().then((res) => {
              this.records = res.data;
            });
            getUser().then((res) => {
              this.data.downPicCount = res.data.lower_braces;
              this.data.upPicCount = res.data.upper_brace;
            });
            getLastUploadTimeByPosition().then((res) => {
              this.bracesTime = res.data;
            });
          }
        });
      });
    },
    DeleteHistory(id){
      var history_id = id;
      var uresData = {
        id: history_id,
      };
      this.$confirm("delete this History，Whether to continue？", "hint", {
        confirmButtonText: "Sure",
        cancelButtonText: " Cancel",
        type: "warning",
      }).then(() => {
        delHistoryProgress(uresData).then((res) => {
          if (res.code == 200) {
            // getCorrectionProgress().then((res) => {
            //   this.picList = res.data;
            // });
            this.Obtain();
            getCorrectionProgressSort().then((res) => {
              this.records = res.data;
            });
            getUser().then((res) => {
              this.data.downPicCount = res.data.lower_brace;
              this.data.upPicCount = res.data.upper_brace;
            });
            getLastUploadTimeByPosition().then((res) => {
              this.bracesTime = res.data;
            });
          }
        });
      });
    },
  },
};
</script>
<style scoped>
@import '~assets/personal.css';

.Change > p {
  font-family: "GenSenMaruGothicTW-Bold";
}

.beame_personal .Start_upper {
  margin-right: 55%;
}
.beame_personal .Start_lower {
  margin-right: 55%;
}

.upload-demo >>> .el-upload {
  width: 100%;
}

.upload >>> .el-upload-dragger {
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0);
  border: none;
}

.delete {
  font-family: "GenSenMaruGothicTW-Bold";
}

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
.photo {
  float: left;
}
.photo > img {
  margin: auto;
  width: 160px;
  height: 150px;
  margin: 0 30px;
}

@media all and (max-width: 570px) {
  .beame_personal .history {
    width: 40%;
  }
  .beame_personal .Start_upper {
    margin-right: 40%;
  }
  .beame_personal .Start_lower {
    margin-right: 40%;
  }
}
/* @media all and (max-width: 380px) {
  .upload >>> .el-upload-dragger {
    width: 360px;
  }
} */
</style>