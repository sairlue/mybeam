<template>
  <div class="beame_time">
    <div class="container-xl">
      <div class="hade">
        <router-link to="/zh-en/about"
          ><img src="@/img/button icon@2x2.png" alt="" />&nbsp;Book an
          appointment</router-link
        >
      </div>
      <div class="row">
        <div class="step">
          <img src="@/img/Group71642x.png" alt="" /><br />
          <span>Select Clinic</span>
          <span>Date & Time</span>
          <span style="color: #cccccc">Contact Info</span>
        </div>
        <div class="col-lg-6 calendar">
          <div class="pc">
            <van-calendar
              :poppable="false"
              confirm-text="Sure"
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
            <van-cell
              title="Select more dates"
              :value="date"
              @click="show = true"
            />
            <van-calendar
              confirm-text="Sure"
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
                  {{ value }} (Full)
                </div>
                <!-- <div v-if="[index] > 12">
                  PM{{ Number(index) }}:00-PM{{ Number(index) + 1 }}:00 (Full)
                </div> -->
              </button>
            </div>
            <div v-else>
              <button
                @click="clickTime(index,value)"
                class="list-item"
                :style="start == index ? 'background-color:#00e567' : ''"
              >
                <div>
                  {{ value }}
                </div>
                <!-- <div v-if="[index] > 12">
                  PM{{ Number(index) }}:00-PM{{ Number(index) + 1 }}:00
                </div> -->
              </button>
            </div>
          </div>
        </div>
        <div class="nextStep">
          <button @click="childMethod()">Next</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getByIdOutpatientEnable } from "@/api/outpatient";
import { getAppointmentList } from "@/api/outpatient";
// 引入组件的英文语言包
import { Locale } from "vant";
import enUS from "vant/lib/locale/lang/en-US";
export default {
  head: {
    title: "Be@me",
    link: [
      {
        rel: "canonical",
        href: "https://beamealigners.com/zh-en/time",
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
        // 8: "0",
        // 9: "0",
        // 10: "0",
        // 11: "0",
        // 12: "0",
        // 13: "0",
        // 14: "0",
        // 15: "1",
        // 16: "1",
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
    Locale.use("en-US", enUS); // 赋值英语语言包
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
        // (month == "3" && date == "9" && this.city.id == "1014") ||
        // (month == "3" && date == "16" && this.city.id == "1014") ||
        // (month == "3" && date == "23" && this.city.id == "1014") ||
        // (month == "3" && date == "30" && this.city.id == "1014") ||
        // (month == "4" && date == "6" && this.city.id == "1014") ||
        // (month == "4" && date == "13" && this.city.id == "1014") ||
        // (month == "4" && date == "20" && this.city.id == "1014") ||
        // (month == "4" && date == "27" && this.city.id == "1014") ||
        // (month == "5" && date == "4" && this.city.id == "1014") ||
        // (month == "5" && date == "11" && this.city.id == "1014") ||
        // (month == "5" && date == "18" && this.city.id == "1014") ||
        // (month == "5" && date == "25" && this.city.id == "1014") ||
        // (month == "6" && date == "1" && this.city.id == "1014") ||
        // (month == "6" && date == "8" && this.city.id == "1014") ||
        // (month == "6" && date == "15" && this.city.id == "1014") ||
        // (month == "6" && date == "22" && this.city.id == "1014") ||
        // (month == "6" && date == "29" && this.city.id == "1014") ||
        // (month == "7" && date == "6" && this.city.id == "1014") ||
        // (month == "7" && date == "13" && this.city.id == "1014") ||
        // (month == "7" && date == "20" && this.city.id == "1014") ||
        // (month == "7" && date == "27" && this.city.id == "1014") ||
        // (month == "8" && date == "3" && this.city.id == "1014") ||
        // (month == "8" && date == "10" && this.city.id == "1014") ||
        // (month == "8" && date == "17" && this.city.id == "1014") ||
        // (month == "8" && date == "24" && this.city.id == "1014") ||
        // (month == "8" && date == "31" && this.city.id == "1014") ||
        // (month == "9" && date == "7" && this.city.id == "1014") ||
        // (month == "9" && date == "14" && this.city.id == "1014") ||
        // (month == "9" && date == "21" && this.city.id == "1014") ||
        // (month == "9" && date == "28" && this.city.id == "1014") ||
        (month == "4" && date == "5") ||
        (month == "4" && date == "15") ||
        (month == "4" && date == "16") ||
        (month == "4" && date == "18" && this.city.id == "1013") ||
        (month == "5" && date == "1" && this.city.id == "1014") ||
        (month == "5" && date == "2" && this.city.id == "1013") ||
        (month == "5" && date == "8" && this.city.id == "1014") ||
        (month == "5" && date == "9" && this.city.id == "1013") ||
        (month == "6" && date == "3") ||
        (month == "7" && date == "1") ||
        (month == "9" && date == "12") ||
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
        (month == "4" && day == "18" && this.city.id == "1013") ||
        (month == "5" && day == "1" && this.city.id == "1014") ||
        (month == "5" && day == "2" && this.city.id == "1013") ||
        (month == "5" && day == "8" && this.city.id == "1014") ||
        (month == "5" && day == "9" && this.city.id == "1013") ||
        (month == "6" && day == "3") ||
        (month == "9" && day == "12") ||
        (month == "10" && day == "1") ||
        (month == "10" && day == "4")
      ) {
        return `${date.getDate() + 1}-${
          date.getMonth() + 1
        }-${date.getFullYear()}`;
      }
      if ((month == "4" && day == "15") || (month == "12" && day == "26")) {
        return `${date.getDate() + 2}-${
          date.getMonth() + 1
        }-${date.getFullYear()}`;
      }
      // if (month == "4" && day == "15") {
      //   return `${date.getFullYear()}-${date.getMonth() + 1}-${
      //     date.getDate() + 4
      //   }`;
      // }
      return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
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
        day: this.date.split("/").reverse().join("-"),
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
          message: "Please select a time",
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
      this.$router.push("/zh-en/liaison");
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
  margin: 0 120px;
}

.beame_time .list-item {
  padding: 11px 0 13px 0;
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

@media (max-width: 992px){
  .beame_time .step span:nth-child(4) {
    margin: 0 52px;
  }
}

@media all and (max-width: 570px) {
  .beame_time .van-cell {
    font-size: 13px !important;
    font-weight: 700;
  }
  
  .beame_time .step span:nth-child(4) {
    margin: 0 25px;
  }
}
</style>