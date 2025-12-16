<template>
<div class="beame_liaison">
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
        <img src="../img/Group71652x.png" alt="" /><br />
        <span>選擇診所</span>
        <span>日期時間</span>
        <span>聯絡資料</span>
      </div>
      <div class="col-lg-12 calendar">
        <div class="input">
         
          <van-field
            v-model="first_name"
            label="名字"
            placeholder="名字"
          />
          <van-field
            v-model="middle_name"
            label="中間名"
            placeholder="中間名"
          />
          <van-field
            v-model="last_name"
            label="姓氏"
            placeholder="姓氏"
          />
          <van-radio-group v-model="sex" direction="horizontal">
            性别&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <van-radio name="男">男</van-radio>
            <van-radio name="女">女</van-radio>
            <van-radio name="隱藏">隱藏</van-radio>
          </van-radio-group>
          <div class="datepicker">
              <span>生日日期</span>
              <el-date-picker
              v-model="birthday_date"
              type="date"
              placeholder="生日日期"
              value-format="yyyy-MM-dd"
              >
            </el-date-picker>
            </div>
          <div class="area">
            國家/地區
            <el-select v-model="value" placeholder="請選擇區號">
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
              confirm-button-text="確認"
              cancel-button-text="取消"
              show-toolbar
              :columns="columns"
              @cancel="showPicker = false"
              @confirm="onConfirm"
            /> 
          </van-popup>-->
          <van-field
            v-model="userPhone"
            type="tel"
            label="手機號"
            placeholder="請輸入手機號"
          />
          <van-field v-model="mail" label="電郵" placeholder="請輸入電郵" />
          <p class="hint">
            請填寫你的電話號碼和郵件，以便我們與您聯繫。這對於你的治療計劃、預約及其他健康相關疑問，甚至任何緊急更新都十分重要.
          </p>
          <p class="subscription" style="margin-top: 40px; margin-bottom: 20px">
            <input
              type="checkbox"
              checked="checked"
              style="margin-right: 5px"
            />
            訂閱 be@me，隨時獲取最新消息
          </p>
          <button style="cursor: pointer" @click="kap1()">保存</button>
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
        href: "https://beamealigners.com/liaison",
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
      birthday_date:"",
      dateofbirth:'',
      userPhone: "",
      mail: "",
      sex: "",
      value: "",
      // showPicker: false,
      options: [
        //添加手机号码区号
        {
          value: "852",
          label: "香港+852",
        },
        {
          value: "853",
          label: "澳門+853",
        },
      ],
      value: "",
    };
  },
  methods: {
    //手机区号弹框
    // onConfirm(value) {
    //   this.value = value;
    //   this.showPicker = false;
    // },
    onConfirm(date) {
        this.dateofbirth = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
        this.birthday_date = false;
      },
    //验证 储存信息
    kap1: function () {
      if (this.first_name == "" && this.middle_name == "" && this.last_name == "") {
        this.$message({
          message: "姓名不能為空",
          type: "warning",
        });
        return;
      }

      if (this.value == "") {
        this.$message({
          message: "地區不能為空",
          type: "warning",
        });
        return;
      }

      if (/^[0-9]\d{4,10}$/.test(this.userPhone) == false) {
        this.$message({
          message: "手機號格式不正確",
          type: "warning",
        });
        return;
      }

      if (/^.{4,23}@.{2,20}\..{1,18}$/.test(this.mail) == false) {
        this.$message({
          message: "電郵格式不正確",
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
      localStorage.setItem("liaison", JSON.stringify(liaison));
      this.$router.push("/screenshot");
    },
  },
};
</script>
<style scoped>
@import '~assets/liaison.css';

.step span:nth-child(4) {
  margin: 0 158px;
}

.area >>> .el-input {
  width: 90%;
}

.beame_liaison >>> .van-field__label{
  width: 7em;
}

.subscription {
  width: 260px;
}

.el-select >>> .el-input__inner {
  border: none !important;
  padding: 0 0 0 38px !important;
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
@media all and (max-width: 992px) {
  .van-radio-group--horizontal {
    padding: 12px 10px;
  }
  .area >>> .el-input {
    font-size: 15px !important;
    padding-right: 0 !important;
  }
}
@media all and (max-width: 570px) {
  .beame_liaison .hade > a {
    font-size: 18px;
  }
}
</style>