<template>
  <div class="beame_liaison">
    <div class="container-xl">
      <div class="hade">
        <router-link to="/zh-en/about"
          ><img src="@/img/button icon@2x2.png" alt="" />&nbsp;Book an
          appointment</router-link
        >
      </div>
      <div class="row">
        <div class="step">
          <img src="@/img/Group71652x.png" alt="" /><br />
          <span>Select Clinic</span>
          <span>Date & Time</span>
          <span>Contact Info</span>
        </div>
        <div class="col-lg-12 calendar">
          <div class="input">
            <van-field
              v-model="first_name"
              label="First Name"
              placeholder="First Name in English"
            />
            <van-field
              v-model="middle_name"
              label="Middle Name"
              placeholder="Middle Name in English"
            />
            <van-field
              v-model="last_name"
              label="Last Name"
              placeholder="Last Name in English"
            />
            <van-radio-group v-model="sex" direction="horizontal">
              Gender&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <van-radio name="male">Male</van-radio>
              <van-radio name="Female">Female</van-radio>
              <van-radio name="hide">Hide</van-radio>
            </van-radio-group>
            <div class="datepicker">
              <span>Date of Birth</span>
              <el-date-picker
              v-model="birthday_date"
              type="date"
              placeholder="Date of Birth"
              value-format="yyyy-MM-dd"
              >
            </el-date-picker>
            </div>
            <div class="area">
              Region
              <el-select v-model="value" placeholder="select region">
                <el-option
                  v-for="item in options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </div>
            <!-- <van-popup v-model="showPicker" round position="bottom">
              <van-picker
                confirm-button-text="confirm"
                cancel-button-text="Cancel"
                show-toolbar
                :columns="columns"
                @cancel="showPicker = false"
                @confirm="onConfirm"
              />
            </van-popup> -->
            <van-field
              v-model="userPhone"
              type="tel"
              label="Mobile"
              placeholder="Please enter phone "
            />
            <van-field
              v-model="mail"
              label="Email"
              placeholder="Please enter email"
            />
            <p class="hint">
              Notice: Please add the correct phone number and email address for us
              to contact you. This is important for any updates regarding your
              treatment plan, booking appointment or any urgent updates regarding
              health and safety.
            </p>
            <p class="subscription" style="margin-top: 40px; margin-bottom: 20px">
              <input
                type="checkbox"
                checked="checked"
                style="margin-right: 5px"
              />
              Follow be@me for our latest updates
            </p>
            <button style="cursor: pointer" @click="kap1()">Next</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  </template>
  <script>
  export default {
    head: {
      title: "Be@me",
      link: [
        {
          rel: "canonical",
          href: "https://beamealigners.com/zh-en/liaison",
        },
        {
          rel: "alternate",
          href: "https://beamealigners.com/liaison",
          hreflang: "zh-hk",
        },
        {
          rel: "alternate",
          href: "https://beamealigners.com/zh-en/liaison",
          hreflang: "zh-en",
        },
        {
          rel: "alternate",
          href: "https://beamealigners.com/zh-mo/liaison",
          hreflang: "zh-mo",
        },
        {
          rel: "alternate",
          href: "https://beamealigners.com/liaison",
          hreflang: "x-default",
        },
      ],
    },
    data() {
      return {
        userName: "",
        first_name:"",
        middle_name:"",
        last_name:"",
        dateofbirth: '',
        birthday_date:'',
        userPhone: "",
        mail: "",
        sex: "",
        value: "",
        // showPicker: false,
        options: [
          //添加手机号码区号
          {
            value: "852",
            label: "Hongkong+852",
          },
          {
            value: "853",
            label: "Macao+853",
          },
        ],
        value: "",
      };
    },
    methods: {
      // //手机区号弹框
      // onConfirm(value) {
      //   this.value = value;
      //   this.showPicker = false;
      // },
      //验证 储存信息
  
      onConfirm(date) {
        this.dateofbirth = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
        this.birthday_date = false;
      },
      
      kap1: function () {
        if (this.first_name == "" && this.middle_name == "" && this.last_name == "") {
          this.$message({
            message: "Name cannot be empty",
            type: "warning",
          });
          return;
        }
  
        if (this.value == "") {
          this.$message({
            message: "Region cannot be empty",
            type: "warning",
          });
          return;
        }
  
        if (/^[0-9]\d{4,10}$/.test(this.userPhone) == false) {
          this.$message({
            message: "Phone number format is not correct",
            type: "warning",
          });
          return;
        }
  
        if (/^.{4,23}@.{2,20}\..{1,18}$/.test(this.mail) == false) {
          this.$message({
            message: "Email format is incorrect",
            type: "warning",
          });
          return;
        }
        var liaison = {
          first_name: this.first_name,
          middle_name: this.middle_name,
          last_name: this.last_name,
          userPhone: this.value + this.userPhone,
          mail: this.mail,
          sex: this.sex,
          birthday_date:this.birthday_date,
        };
        console.log(liaison);
        localStorage.setItem("liaison", JSON.stringify(liaison));
        this.$router.push("/zh-en/screenshot");
      },
    },
  };
  </script>
  <style scoped>
  @import '~assets/liaison.css';
  
  .step span:nth-child(4) {
    margin: 0 120px;
  }
  .area >>> .el-input {
    width: 90%;
  }
  
  .beame_liaison >>> .van-field__label{
    width: 7em;
  }
  
  .subscription {
    width: 350px;
  }
  
  .el-select >>> .el-input__inner {
    border: none !important;
    padding: 0 0 0 65px !important;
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
  @media all and (max-width: 992px) {
    .van-radio-group--horizontal {
      padding: 12px 0px 12px 10px;
    }
    .area >>> .el-input {
      font-size: 15px !important;
      padding-right: 0 !important;
    }
  }
  @media all and (max-width: 570px) {
    .van-radio-group >>> .van-radio__label {
      margin-left: 5px;
      font-size: 12px;
    }
    .van-radio--horizontal {
      margin-right: 8px;
    }
    .beame_liaison .step span:nth-child(4) {
      margin: 0 28px;
    }
    .beame_liaison .subscription {
      font-size: 12px;
    }
  }
  </style>