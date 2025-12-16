<template>
  <div class="beame_periphery">

    <!-- 导航组件封装 -->
    <Navigationen></Navigationen>
    <div class="container-xl top"></div>
    <div class="container-xl">
      <div class="row periphery">
        <div class="col-lg-6">
          <div class="periphery-head1">
            <img v-if="toggle == 2" src="@/img/Frame 66424.png" alt="" />
            <img v-if="toggle == 3" src="@/img/Frame 70785.png" alt="" />
            <img v-if="toggle == 4" src="@/img/Frame 70796.png" alt="" />
            <img v-if="toggle == 5" src="@/img/Frame 70807.png" alt="" />
            <div class="periphery-head2">
              <img @click="ys(2)" src="@/img/Frame 66424.png" alt="" />
              <img @click="ys(3)" src="@/img/Frame 70785.png" alt="" />
              <img @click="ys(4)" src="@/img/Frame 70796.png" alt="" />
              <img @click="ys(5)" src="@/img/Frame 70807.png" alt="" />
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="toothbrush">
            <h2>
              {{ data.name }}
            </h2>
            <div class="price">
              <span>Price</span
              ><span>{{ data.currency }} ${{ data.money }}</span>
            </div>
            <img src="@/img/Group 7071@2x.png" alt="" />
            <h4>
              <img src="@/img/button icon66.png" alt="" />&nbsp;One charging
              station
            </h4>
            <h4>
              <img src="@/img/button icon66.png" alt="" />&nbsp;Two be@meSonic
              Heads
            </h4>
            <h4>
              <img src="@/img/button icon66.png" alt="" />&nbsp;30-day
              money-back guarantee
            </h4>
            <h4>
              <img src="@/img/button icon66.png" alt="" />&nbsp;Free shipping
            </h4>
            <h4>
              <img src="@/img/button icon66.png" alt="" />&nbsp;One-year
              warranty
            </h4>
            <p class="periphery-head-p">
              Feel the power and freshness from be@me`s intergalactic Sonic
              ToothBrush. The Sonic toothbrush will clear out the way for your
              day to day smiles.
            </p>
            <div class="icon">
              <img src="@/img/填充图标_支付_银行卡@2x.png" alt="" />
              <img src="@/img/填充图标_支付_银行卡@2x.png" alt="" />
            </div>
            <el-button
              onClick=" fbq ( 'track' , 'Pay' )"
              type="text"
              @click="dialogTableVisible = true"
              >Buy now<img src="@/img/jinan1.png" alt="" />
            </el-button>
            <el-dialog :visible.sync="dialogTableVisible">
              <div class="pen">
                <img src="@/img/Shopping cart@2x.png" alt="" />
                <h2>be@me Sonic electric toothbrush</h2>
              </div>
              <div class="data">
                <van-field
                  v-model="userName"
                  label="Name"
                  placeholder="Full Name in English"
                />

                <div class="area">
                  Region
                  <el-select
                    v-model="value"
                    style="width: 160px"
                    placeholder="Please select a region"
                  >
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
                  label="Mobile"
                  placeholder="Please enter the Mobile"
                />
                <van-field
                  v-model="mail"
                  label="mail"
                  placeholder="example@gmail.com"
                />
                <van-field
                  v-model="address"
                  label="Address"
                  placeholder="Please enter the address"
                />
                <button @click="kap1()">To pay</button>
              </div>
            </el-dialog>
          </div>
        </div>
      </div>
    </div>
    <div class="container-xl">
      <div class="row introduce">
        <div class="col-lg-6 picture">
          <img src="@/img/Frame 66428.png" alt="" />
        </div>
        <div class="col-lg-6 Features">
          <img src="@/img/Frame.png" alt="" />
          <h2>
            Experience deeper cleaning capable of vibrating 48000 times/minute
          </h2>
          <van-collapse
            style="text-align: left; margin-top: 30px"
            v-model="activeName"
            accordion
          >
            <van-collapse-item title="Ultra Speed, Super Vibrations" name="1">
              <div style="margin-bottom: 10px">
                The be@meSonic Vibrates at a maximum of 48,000 times a minute -
                a speed that passes that of your average electrical toothbrush
                by 14 times. With be@meSonic you can clean more safely and
                effectively instead of your traditional teeth scrubbing. Use the
                intergalactic powerhouse to get your teeth ready!
              </div>
            </van-collapse-item>
            <van-collapse-item title="key Features" name="2"
              ><div style="margin-bottom: 10px">
                It also comes with three different modes for all your needs -
                Clean, Gentle, and white. Also, the multi-purpose brush head
                with tongue-cleaner ensures you can clean even more when you
                brush. <br />
                Zone out when you brush as the automatic 2-minute timer with
                30-second reminders makes sure that you're brushing for as long
                as recommended by dentists. No silent counting is needed. <br />
                The low battery notifications and wireless charger make it so
                easy for you to never run out of juice.
              </div>
            </van-collapse-item>
            <van-collapse-item title="What's in the Box ?" name="3"
              ><div style="margin-bottom: 10px">
                One Zenyum Sonic Toothbrush<br />
                One wireless charger
              </div></van-collapse-item
            >
            <van-collapse-item title="Brush Head Value Plan" name="4"
              ><div style="margin-bottom: 10px">
                Dentists recommend you to change brush heads regularly for an
                optimal and hygienic cleaning experience. <br />
                This is why we designed the Brush Head Value Plan - the more
                cost-effective way for you to keep track of when to change your
                brush head, by getting them delivered right to your doorstep,
                shipping is free as well!
              </div></van-collapse-item
            >
            <van-collapse-item title="How to use" name="5"
              ><div style="margin-bottom: 10px">
                Attach a brush head to the handle, avoid splashing ,guide the
                brush-head to your teeth before switching the appliance on.<br />
                Prepare your toothbrush by rinsing it with a little bit of
                water. Add a pea-sized amount of toothpaste on top.<br />
                Place the bristles against the teeth at a slight angle towards
                the gum line<br />
                Press the ‘On’ button to turn the toothbrush,There are three
                cleaning modes.<br />
                Prepare your toothbrush by rinsing it with a little bit of
                water. Add a pea-sized amount of toothpaste on top.<br />
                Once the be@meSonic Toothbrush stops after two minutes spit out
                the remnants of toothpaste, saliva, and water into a clean sink.
                Finish by rinsing your mouth with cold water.
              </div></van-collapse-item
            >
          </van-collapse>
        </div>
      </div>
    </div>
    <div class="container-xl">
      <div class="row Advantage">
        <h2>be@meSonic Toothbrush</h2>
        <div class="col-lg-3">
          <div class="illustrate">
            <img src="@/img/Frame 6796@2x.png" alt="" />
            <h4>Waterproof Resistance</h4>
            <p>
              be@meSonic was designed to be used in extremely wet conditions.<br />Don’t
              be afraid to use it even in the shower!
            </p>
          </div>
        </div>
        <div class="col-lg-3">
          <div class="illustrate">
            <img src="@/img/Frame 6796_1@2x.png" alt="" />
            <h4>Doctor recommended</h4>
            <p>
              be@meSonic is highly recommended by HK orthodontists for its
              stability in oral care and teeth cleaning.
            </p>
          </div>
        </div>
        <div class="col-lg-3">
          <div class="illustrate">
            <img src="@/img/Frame 6796_2@2x.png" alt="" />
            <h4>Designed for class</h4>
            <p>
              Our French designers built the beam sonic with a double-sided
              core, and seven-layer cover grip to maximize appeal and
              comfortability
            </p>
          </div>
        </div>
        <div class="col-lg-3">
          <div class="illustrate">
            <img src="@/img/Frame 6795@2x.png" alt="" />
            <h4>Deep Cleaning</h4>
            <p>
              BeamSonic is a Patented Technology capable of vibrating 48000
              timers per minute. A speed increase of 14 times compared to the
              normal toothpaste
            </p>
          </div>
        </div>
        <el-button class="Buy" type="text" @click="dialogTableVisible = true"
          >Buy now<img src="@/img/jinan1.png" alt="" />
        </el-button>
      </div>
    </div>
    <!-- 底部组件封装 -->
    <Bottomen></Bottomen>
  </div>
</template>
<script>
import { payen, commodityen } from "@/api/outpatient";
import Navigationen from "@/components/Navigationen.vue";
import Bottomen from "@/components/Bottomen.vue";
export default {
  head:{
    title: 'Be@me',
    link: [{
      rel: 'canonical',
      href: 'https://beamealigners.com/zh-en/periphery'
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
    Navigationen,
    Bottomen,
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
          label: " Hong Kong+852",
        },
        {
          value: "853",
          label: " Macao+853",
        },
      ],
      value: "",
    };
  },
  mounted() {
    this.replace = JSON.parse(localStorage.getItem("Screen"));
    //获取商品信息
    commodityen().then((res) => {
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
          message: "Incorrect mobile phone number format",
          type: "warning",
        });
        return;
      }

      if (this.mail == "") {
        this.$message({
          message: "The mailbox format is incorrect",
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
      payen(uresData).then((res) => {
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
  width: 100%;
}

.van-collapse >>> .van-collapse-item__content {
  font-size: 16px !important;
}
.Advantage {
  background-size: 100% 100%;
}
.illustrate > p {
  padding: 0 15%;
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
  font-family: "Omnium-ExtraBold";
}
p,
span,
div {
  font-family: "Comfortaa-Bold";
}
@media all and (max-width: 992px) {
  .Buy {
    width: 60%;
  }
}
@media all and (max-width: 570px) {
  .van-collapse >>> .van-cell {
    font-size: 17px !important;
  }

  .el-dialog__wrapper >>> .el-dialog {
    width: 95% !important;
  }
  
  .van-collapse-item >>> .van-cell__title {
  font-size: 15px;
}
}
</style>