<template>
  <div class="beame_time">
    <div class="container-xl">
      <div class="hade">
        <router-link to="/about"
          ><img
            src="../img/button icon@2x2.png"
            alt=""
          />&nbsp;預約口腔掃描</router-link
        >
      </div>
      <div class="row">
        <div class="step">
          <img src="../img/Group71642x.png" alt="" /><br />
          <span>選擇診所</span>
          <span>日期時間</span>
          <span style="color: #cccccc">聯絡資料</span>
        </div>
        <div class="col-lg-6 calendar">
          <div class="pc">
            <van-calendar
              :poppable="false"
              confirm-text="確認"
              title="日期選擇"
              color="#00E467"
              v-model="show"
              :min-date="minDate"
              :max-date="maxDate"
              :formatter="formatter"
              @confirm="onConfirm"
              :show-confirm="false"
              :style="{ height: '520px' }"
            />
          </div>
          <div class="move">
            <van-cell title="選擇更多日期" :value="date" @click="show = true" />
            <van-calendar
              confirm-text="確認"
              title="日期選擇"
              color="#00E467"
              v-model="show"
              :min-date="minDate"
              :max-date="maxDate"
              :formatter="formatter"
              @confirm="onConfirm"
            />
          </div>
        </div>
        <div class="col-lg-6 choice">
          <div class="time-button" v-for="(value, index) in time" :key="index">
            <div v-if="checkEnable(index)">
              <button class="list-item" style="background-color: #eee">
                <div>
                  {{ value }} (預約已滿)
                </div>
                <!-- <div v-if="[index] > 12">
                  下午{{ Number(index) }}:00-下午{{ Number(index) + 1 }}:00
                  (預約已滿)
                </div> -->
              </button>
            </div>
            <div v-else>
              <button
                @click="clickTime(index)"
                class="list-item"
                :style="start == index ? 'background-color:#00e567' : ''"
              >
                <div>
                  {{value}}
                </div>
                <!-- <div v-if="[index] > 12">
                  下午{{ Number(index) }}:00-下午{{ Number(index) + 1 }}:00
                </div> -->
              </button>
            </div>
          </div>
        </div>
        <div class="nextStep">
          <button @click="childMethod()">下一步</button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { getByIdOutpatientEnable } from "@/api/outpatient";
import { getAppointmentList } from "@/api/outpatient";
// 引入组件的繁体语言包
import { Locale } from "vant";
import zhHK from "vant/lib/locale/lang/zh-HK";
export default {
  head: {
    title: "Be@me",
    link: [
      {
        rel: "canonical",
        href: "https://beamealigners.com/time",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/time",
        hreflang: "zh-hk",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-en/time",
        hreflang: "zh-en",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/zh-mo/time",
        hreflang: "zh-mo",
      },
      {
        rel: "alternate",
        href: "https://beamealigners.com/time",
        hreflang: "x-default",
      },
    ],
  },

  data() {
    return {
      date: "",
      show: false,
      city: [{}],
      appointmentList:[],
      time: {
        // 10: "0",
        // 11: "0",
        // 12: "0",
        // 13: "0",
        // 14: "0",
        // 15: "0",
        // 16: "0",
        // 17: "1",
        // 18: "1",
      },
      start: null,
      showTime:null,
      minDate: new Date(),
      maxDate: new Date(),
    };
  },
  async mounted() {
    this.city = JSON.parse(localStorage.getItem("city")); //获取本地数据
    this.date = this.formatDate(new Date()); //获取当前时间
    await this.getAppointment();
    this.sj(); //执行获取当天可以预约时间事件
    this.maxDate = this.getNewDay(14); //执行获取往后14天可以预约时间事件
    Locale.use("zh-HK", zhHK); // 赋值繁体语言包
  },

  methods: {
    checkEnable(data){
     
     var appointHas = this.appointmentList.find((v) =>{
       
         if(v.appointment_time == data){
           return true;
         }else{
           return false;
         }
       
     }); 
     if(typeof(appointHas) !== 'undefined'){
       return true;
     }else{
       return false;
     }
     
   // return JSON.parse(appointHas);
    
   },
    //判断 节假日不可预约
    formatter(day) {
      const month = day.date.getMonth() + 1;
      const date = day.date.getDate();

      if (
        (month == "1" && date == "1") ||
        (month == "2" && date == "1") ||
        (month == "2" && date == "2") ||
        (month == "2" && date == "3") ||
        (month == "4" && date == "5") ||
        (month == "4" && date == "15") ||
        (month == "4" && date == "16") ||
        (month == "4" && date == "18" && this.city.id == "1001") ||
        (month == "5" && date == "1" && this.city.id == "1002") ||
        (month == "5" && date == "2" && this.city.id == "1001") ||
        (month == "5" && date == "8" && this.city.id == "1002") ||
        (month == "5" && date == "9" && this.city.id == "1001") ||
        (month == "6" && date == "3") ||
        (month == "7" && date == "1") ||
        (month == "9" && date == "11") ||
        (month == "10" && date == "1") ||
        (month == "10" && date == "4") ||
        (month == "12" && date == "26") ||
        (month == "12" && date == "27")
      ) {
        day.type = "disabled";
      }
      return day;
    },

    //当天时间显示
    formatDate(date) {
      const month = date.getMonth() + 1;
      const day = date.getDate();
      if (
        (month == "4" && day == "5") ||
        (month == "4" && day == "18" && this.city.id == "1001") ||
        (month == "5" && day == "1" && this.city.id == "1002") ||
        (month == "5" && day == "2" && this.city.id == "1001") ||
        (month == "5" && day == "8" && this.city.id == "1002") ||
        (month == "5" && day == "9" && this.city.id == "1001") ||
        (month == "6" && day == "3") ||
        (month == "9" && day == "12") ||
        (month == "10" && day == "1") ||
        (month == "10" && day == "4")
      ) {
        return `${date.getFullYear()}-${date.getMonth() + 1}-${
          date.getDate() + 1
        }`;
      }
      if ((month == "4" && day == "15") || (month == "12" && day == "26")) {
        return `${date.getFullYear()}-${date.getMonth() + 1}-${
          date.getDate() + 2
        }`;
      }
      // if (month == "4" && day == "15") {
      //   return `${date.getFullYear()}-${date.getMonth() + 1}-${
      //     date.getDate() + 4
      //   }`;
      // }
      return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

      // if (date.getDay() == 3 && this.city.id == "1014") {
      //   this.day = date.getDate() + 1;
      //   return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()+1}`;
      // }
    },
    //执行获取往后14天不可以预约时间事件
    getNewDay(days) {
      var nDate = new Date();
      var millSeconds = Math.abs(nDate) + days * 24 * 60 * 60 * 1000;
      var rDate = new Date(millSeconds);
      var year = rDate.getFullYear();
      var month = rDate.getMonth() + 1;
      if (month < 10) month = "0" + month;
      var date = rDate.getDate();
      if (date < 10) date = "0" + date;
      return new Date(year + "-" + month + "-" + date);
    },

    //选择的日期
    onConfirm(date) {
      this.start = null;
      this.show = false;
      this.date = this.formatDate(date);
      var uresData = {
        id: this.city.id,
        day: this.date,
      };
      //发送选择的日期可预约时间请求
      getByIdOutpatientEnable(uresData).then((res) => {
        this.time = res.data;
      });
    },

    //下一步并判断是否选择时间
    childMethod() {
      if (this.start == null) {
        this.$message({
          message: "預約時間不能為空",
          type: "warning",
        });
        return;
      }
      //数据储存
      var time = {
        start: this.start,
        showTime:this.showTime,
        date: this.date,
      };
      localStorage.setItem("time", JSON.stringify(time));
      this.$router.push("/liaison");
    },

    //点击选择时间的事件
    clickTime(start,showTime) {
      this.start = start;
      this.showTime = showTime;
    },

    //获取当天所有可以预约时间事件
    sj() {
      var uresData = {
        id: this.city.id,
        day: this.date,
      };
      // 获取所有可以预约时间请求
      getByIdOutpatientEnable(uresData).then((res) => {
        this.time = res.data;
        // debugger
      });
    },
    async getAppointment(){
      var uresData = {
        id: this.city.id,
        day: this.date,
      };
      // 获取所有可以预约时间请求
     await getAppointmentList(uresData).then((res) => {
        this.appointmentList = res.data;
       
        // debugger
      });
    }
  },
};
</script>
<style>
@import '~assets/time.css';

.beame_time .step span:nth-child(4) {
  margin: 0 158px;
}

.beame_time .list-item {
  padding: 8px 0 10px 0;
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

@media (max-width: 992px){
  .beame_time .step span:nth-child(4) {
    margin: 0 52px;
  }
}

@media all and (max-width: 570px) {
  .beame_time .hade > a {
    font-size: 18px;
  }
  
  .beame_time .van-cell {
    font-size: 17px !important;
  }
}
</style>