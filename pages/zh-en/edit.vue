<template>
  <div class="beame_edit">
    <div class="container-xl">
      <div class="row archives">
        <h3 class="archives1">Edit profile</h3>
        <div class="archives2">
          <el-upload
            class="avatar-uploader"
            :headers="myHeaders"
            action="https://p201.visibleone.io/api/user/uploadUserIcon"
            :show-file-list="false"
            :data="userid"
            :on-success="handleAvatarSuccess"
            :before-upload="beforeAvatarUpload"
          >
            <img v-if="imageUrl" :src="imageUrl" class="avatar" />
            <i v-else class="">
              <img
                style="width: 80px; height: 80px"
                src="@/img/Frame33.png"
                alt=""
            /></i>
          </el-upload>
        </div>
        <div class="data">
          <van-field
            v-model="userName"
            label="Name"
            placeholder="Please type in your name"
            maxlength="40"
          />
          <van-field
            v-model="userPhone"
            type="tel"
            label="cell phone"
            placeholder="Please enter the phone number"
            maxlength="20"
          />
          <van-field
            v-model="mail"
            label="Mail"
            placeholder="please input your email"
            maxlength="30"
          />
          <van-field
            v-model="address"
            rows="1"
            autosize
            label="address"
            type="textarea"
            maxlength="50"
            show-word-limit
            placeholder="Please enter your personal address"
          />
        </div>
        <div>
          <button @click="sign" class="Submit">Submit</button>
        </div>

        <div>
          <router-link to="/zh-en/personal"
            ><button class="giveup">Quit editing</button></router-link
          >
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { updateMyInfo } from "@/api/outpatient";
import { getUser } from "@/api/outpatient";
export default {
  head:{
    title: 'Be@me',
    link: [{
      rel: 'canonical',
      href: 'https://beamealigners.com/zh-en/edit'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/edit',
      hreflang: 'zh-hk'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/zh-en/edit',
      hreflang: 'zh-en'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/zh-mo/edit',
      hreflang: 'zh-mo'
    }, {
      rel: 'alternate',
      href: 'https://beamealigners.com/edit',
      hreflang: 'x-default'
    }
    ]
  },

  data() {
    return {
      imageUrl: "",
      userName: "",
      userPhone: "",
      mail: "",
      address: "",
      uresData: {},
      myHeaders: {},
      userid:{}
    };
  },
  mounted() {
    //获取本地储存数据
    var data = JSON.parse(localStorage.getItem("data"));
    this.myHeaders.token = data.token;

    //获取个人信息
    this.$root.$refs.loading.start();
    getUser().then((res) => {
      if (res.data.profile_image != "") {
        this.imageUrl = res.data.profile_image;
      }
      this.$root.$refs.loading.finish();
      this.userid = {userid:res.data.id};
      this.userName = res.data.name;
      this.userPhone = res.data.phone;
      this.mail = res.data.email;
      this.address = res.data.address;
    });
  },

  methods: {
    //上传图片
    handleAvatarSuccess(res, file) {
      if (res.code == 200) {
    
        this.imageUrl = res.data;
      }
    },
    beforeAvatarUpload(file) {
      // const isJPG = file.type === "image/jpeg/PNG";
      const isLt2M = file.size / 1024 / 1024 < 2;
      // if (!isJPG) {
      //   this.$message.error("上傳頭像圖片只能是JPG格式！");
      // }
      if (!isLt2M) {
        this.$message.error(
          "The size of uploaded avatar image cannot exceed 2MB"
        );
      }
      return isLt2M;
    },

    //提交个人信息事件
    sign() {
      this.subData = Object.assign(this.uresData);
      var uresData = {
        userName: this.userName,
        phone: this.userPhone,
        mail: this.mail,
        address: this.address,
      };
      //修改个人信息请求
      updateMyInfo(uresData).then((res) => {
       
        if (res.code == 200) {
          this.$router.push("/zh-en/personal");
        }
      });
    },
  },
};
</script>
<style>
@import '~assets/edit.css';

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
</style>