<template>
  <div class="beame_periphery">

    <!-- 导航组件封装 -->
    <Navigation></Navigation>
    <div class="container-xl top">
    </div>
    <div class="container-xl">
      <div class="row periphery">
        <div class="col-lg-6">
          <div class="periphery-head1">
            <img v-if="toggle == 2" src="../img/Frame 66424.png" alt="" />
            <img v-if="toggle == 3" src="../img/Frame 70785.png" alt="" />
            <img v-if="toggle == 4" src="../img/Frame 70796.png" alt="" />
            <img v-if="toggle == 5" src="../img/Frame 70807.png" alt="" />
            <div class="periphery-head2">
              <img @click="ys(2)" src="../img/Frame 66424.png" alt="" />
              <img @click="ys(3)" src="../img/Frame 70785.png" alt="" />
              <img @click="ys(4)" src="../img/Frame 70796.png" alt="" />
              <img @click="ys(5)" src="../img/Frame 70807.png" alt="" />
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="toothbrush">
            <h2>
              {{ data.name }}
            </h2>
            <div class="price">
              <span>單價</span
              ><span>{{ data.currency }} ${{ data.money }}</span>
            </div>
            <img src="../img/Group 7071@2x.png" alt="" />
            <h4>
              <img src="../img/button icon66.png" alt="" />&nbsp;⼀個充電底座
            </h4>
            <h4>
              <img
                src="../img/button icon66.png"
                alt=""
              />&nbsp;两個be@meSonic™聲波牙刷頭
            </h4>
            <h4>
              <img src="../img/button icon66.png" alt="" />&nbsp;30天滿意保證期
            </h4>
            <h4><img src="../img/button icon66.png" alt="" />&nbsp;免費送貨</h4>
            <h4>
              <img src="../img/button icon66.png" alt="" />&nbsp;⼀年保養期
            </h4>
            <p class="periphery-head-p">
              感受be@meSonic™星際聲波牙刷的⼒量和新鮮感。be@meSonic™聲波震動牙刷將會為你帶來每天令⼈滿意的微笑。
            </p>
            <div class="icon">
              <img src="../img/填充图标_支付_银行卡@2x.png" alt="" />
              <img src="../img/填充图标_支付_银行卡@2x.png" alt="" />
            </div>
            <el-button
              onClick=" fbq ( 'track' , 'Pay' )"
              type="text"
              @click="dialogTableVisible = true"
              >立刻購買<img src="../img/jinan1.png" alt="" />
            </el-button>
            <el-dialog :visible.sync="dialogTableVisible">
              <div class="pen">
                <img src="../img/Shopping cart@2x.png" alt="" />
                <h2>be@me聲波電動牙刷</h2>
              </div>
              <div class="data">
                <van-field
                  v-model="userName"
                  label="姓名"
                  placeholder="請輸入用戶名"
                />

                <div class="area">
                  國家/地區
                  <el-select v-model="value" style="width: 160px" placeholder="請選擇區號">
                    <el-option
                      v-for="item in options"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </div>
                <van-field
                  v-model="userPhone"
                  type="tel"
                  label="手機號"
                  placeholder="請輸入手機號"
                />
                <van-field
                  v-model="mail"
                  label="電郵"
                  placeholder="請輸入電郵"
                />
                <van-field
                  v-model="address"
                  label="地址"
                  placeholder="請輸入地址"
                />
                <button @click="kap1()">去付款</button>
              </div>
            </el-dialog>
          </div>
        </div>
      </div>
    </div>
    <div class="container-xl">
      <div class="row introduce">
        <div class="col-lg-6 picture">
          <img src="../img/Frame 66428.png" alt="" />
        </div>
        <div class="col-lg-6 Features">
          <img src="../img/Frame.png" alt="" />
          <h2>
            beameSonic ™聲波震動牙刷， 全球獨家專利技術每分鐘四萬八千次，
            High-Tech。
          </h2>
          <van-collapse
            style="text-align: left; margin-top: 30px"
            v-model="activeName"
            accordion
          >
            <van-collapse-item title="超高速,强震動" name="1">
              <div style="margin-bottom: 10px">
                beameSonic™聲波電動牙刷是市場聲波震動頻率最高的牙刷。每分鐘能發出高達48000次聲波震動，比普通電動牙刷的速度快14倍。有了beameSonic™，你可以更安全有效地清潔牙齒，而不只是傳統輕輕地清潔牙齒的表面。現在立刻使用beameSonic™星際聲波牙刷，為你的牙齒帶來健康美白的未來！
              </div>
            </van-collapse-item>
            <van-collapse-item title="獨特之處" name="2"
              ><div style="margin-bottom: 10px">
                be@meSonic™星際聲波牙刷具有3種不同的模式可滿足用家的需求-日常潔淨模式、溫和清潔模式和強度美白模式。
                經過專業牙醫驗證，最佳刷牙時間為2分鐘，be@meSonic™星際聲波電動牙刷在達到2分鐘後會自動停止。而be@meSonic™在電池電量不足時也會提前通知，我們更提供usb充電底座，確保您的be@meSonic™帶來無窮無盡的潔齒體驗。
              </div>
            </van-collapse-item>
            <van-collapse-item title="盒子裏面有什麼" name="3"
              ><div style="margin-bottom: 10px">
                ⼀個be@meSonic星際聲波電動牙刷機身<br />
                ⼀個be@meSonic充電底座<br />
                兩個be@meSonic專屬牙刷頭<br /></div
            ></van-collapse-item>
            <van-collapse-item title="刷頭訂購計劃" name="4"
              ><div style="margin-bottom: 10px">
                我們的牙醫建議您每3個月定期更換牙刷頭，以獲得最佳的⼝腔衛⽣清潔體驗。可另外選購be@meSonic™特級柔軟刷頭3件裝。
              </div></van-collapse-item
            >
            <van-collapse-item title="我們的承諾" name="5"
              ><div style="margin-bottom: 10px">
                be@meSonic™ 聲波震動牙刷享用一年保養期。<br />
                若在妥善按照指引使用產品的情況下出現問題，我們將為你辦理退換。
              </div></van-collapse-item
            >
          </van-collapse>
        </div>
      </div>
    </div>
    <div class="container-xl">
      <div class="row Advantage">
        <h2>be@meSonic 星際聲波牙刷優勢</h2>
        <div class="col-lg-3">
          <div class="illustrate">
            <img src="../img/Frame 6796@2x.png" alt="" />
            <h4>IPX7級防水</h4>
            <p>
              全身可水洗，可在水下沖洗，沐浴<br />使用也不怕，隨意浸泡，滴水不入。
            </p>
          </div>
        </div>
        <div class="col-lg-3">
          <div class="illustrate">
            <img src="../img/Frame 6796_1@2x.png" alt="" />
            <h4>牙醫推薦</h4>
            <p>根據調研，be@meSonic™星際<br />聲波電動牙刷獲得眾多牙醫推薦。</p>
          </div>
        </div>
        <div class="col-lg-3">
          <div class="illustrate">
            <img src="../img/Frame 6796_2@2x.png" alt="" />
            <h4>時尚美觀</h4>
            <p>匠心工藝，親膚手感，雙層外<br />殼，7道噴漆手感工藝。</p>
          </div>
        </div>
        <div class="col-lg-3">
          <div class="illustrate">
            <img src="../img/Frame 6795@2x.png" alt="" />
            <h4>深層潔牙</h4>
            <p>
              全球獨家專利技術，每分鐘能高<br />達48000次聲波震動，比普通電<br />動牙刷的速度快14倍。
            </p>
          </div>
        </div>
        <el-button class="Buy" type="text" @click="dialogTableVisible = true"
          >立刻購買<img src="../img/jinan1.png" alt="" />
        </el-button>
      </div>
    </div>
    <!-- 底部组件封装 -->
    <Bottom></Bottom>
  </div>
</template>
<script>
import { pay, commodity } from "@/api/outpatient";
import Navigation from "@/components/Navigation.vue";
import Bottom from "@/components/Bottom.vue";
export default {

head:{
  title: 'Be@me',
  link: [{
    rel: 'canonical',
    href: 'https://beamealigners.com/periphery'
  }, {
    rel: 'alternate',
    href: 'https://beamealigners.com/periphery',
    hreflang: 'zh-hk'
  }, {
    rel: 'alternate',
    href: 'https://beamealigners.com/zh-en/periphery',
    hreflang: 'zh-en'
  }, {
    rel: 'alternate',
    href: 'https://beamealigners.com/zh-mo/periphery',
    hreflang: 'zh-mo'
  }, {
    rel: 'alternate',
    href: 'https://beamealigners.com/periphery',
    hreflang: 'x-default'
  }
  ]
},
  components: {
    Navigation,
    Bottom,
  },
  data() {
    return {
      userName: "",
      userPhone: "",
      mail: "",
      address: "",
      replace: 1,
      activeName: "1", //默认打开第一个折叠面板
      toggle: "2",
      commodityId: "1",
      uresData: {},
      data: {},
      dialogTableVisible: false,
      options: [
        //手机号码区号
        {
          value: "852",
          label: " 香港+852",
        },
        {
          value: "853",
          label: " 澳門+853",
        },
      ],
      value: "",
    };
  },
  mounted() {
    this.replace = JSON.parse(localStorage.getItem("Screen"));
    //获取商品信息
    commodity().then((res) => {
      this.data = res.data;
    });
  },
  methods: {
    //点击切换图片事件
    ys(a) {
      this.toggle = a;
    },
    //验证信息 发送购买请求
    kap1: function () {
      if (this.userName == "") {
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

      if (this.mail == "") {
        this.$message({
          message: "電郵格式不正確",
          type: "warning",
        });
        return;
      }

      this.subData = Object.assign(this.uresData);
      var uresData = {
        name: this.userName,
        phone: this.value + this.userPhone,
        mail: this.mail,
        address: this.address,
        commodityId: this.commodityId,
      };
      pay(uresData).then((res) => {
        if (res.code == 200) {
          location.href = res.data;
        }
      });
    },
  },
};
</script>
<style scoped>
@import '~assets/periphery.css';

.area >>> .el-input {
  width: 80%;
}
.van-collapse >>> .van-collapse-item__content {
  font-size: 16px !important;
}

.van-collapse-item >>> .van-cell__title {
  font-size: 19px;
  font-weight: 700;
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
@media all and (max-width: 770px) {
  .Buy{
    width: 60%;
  }
}

@media all and (max-width: 570px) {
  .van-collapse>>>.van-cell{
    font-size: 17px !important;
  }

  .el-dialog__wrapper>>>.el-dialog{
    width: 95% !important;
  }
  
  .van-collapse-item >>> .van-cell__title {
  font-size: 15px;
}
}
</style>