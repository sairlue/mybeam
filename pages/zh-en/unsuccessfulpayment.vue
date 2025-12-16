<template>
    <div class="beame_payment">
        <div @click="jump" class="container-xl fixed-top discount">
          <h2>be@me clear aligners only $14,980, Invest in yourself</h2>
          <router-link to="/zh-en/about">
            <span
              >Go to special offer copy<img src="@/img/arrow.png" alt="" /></span
          ></router-link>
        </div>
    
        <Navigationen style="top: 40px"/>
        <div class="container-xl top payment-container">
            <img src="../../img/unsuccess.svg" alt="unuccess">
            <h2>Payment unsuccessful</h2>
            <p>Your Billing cannot be completed. <router-link to="#">Learn More</router-link></p>
        </div>
        <Bottomen/>
    </div>
</template>
    
<script>
import Navigationen from "@/components/Navigationen.vue";
import Bottomen from "@/components/Bottomen.vue";
    
    export default{
      components: {
        Navigationen,
        Bottomen
      },
      
      methods: {
        jump() {
          this.$router.push("/zh-en/about");
        }
      }
    }
</script>
    
<style>
@import '~assets/payment.css';
    
.discount {
    height: 40px;
    display: flex;
    text-align: center;
    background-color: #00e467;
}
.discount > h2 {
    font-size: 15px;
    margin-top: 12px;
    margin-left: 36%;
    font-family: 'Omnium-Bold';
}
.discount > a {
    margin-top: 8px;
    margin-left: 20%;
}
.discount > a > span {
    font-weight: 700;
    font-family: "Omnium-ExtraBold";
}
.discount > a > span > img {
    width: auto;
    padding-bottom: 2px;
}

.beame_payment .payment-container h2{
    font-family: 'Omnium-ExtraBold';
}

.beame_payment .payment-container p,
.beame_payment .payment-container > .bill span:first-of-type{
    font-family: 'Omnium-Medium';
}

.beame_payment .payment-container > .bill span:last-of-type{
    font-family: 'Omnium-Bold';
}
    
@media all and (max-width: 1400px) {
    .discount > a {
        display: none;
    }
    .discount > a > span {
       display: none;
    }
    .discount > a > span > img {
        display: none;
    }
    .discount > h2 {
        font-size: 16px;
        margin-top: 12px;
        margin-left: 0;
        margin: auto;
    }
}
    
@media (max-width: 992px){
    .discount > a {
        display: none;
    }
    .discount > a > span {
        display: none;
    }
    .discount > a > span > img {
        display: none;
    }
    .discount > h2 {
        font-size: 16px;
        margin-top: 12px;
        margin-left: 0;
        margin: auto;
    }
}
    
@media (max-width: 570px){
    .discount > h2 {
        font-size: 14px;
        margin-top: 12px;
        margin: auto;
        padding: 0 5px;
    }
    .discount > a {
        display: none;
    }
    .discount > a > span {
        display: none;
    }
    .discount > a > span > img {
        display: none;
    }
}
</style>