<template>
    <div class="beame_payment">
        <div @click="jump" class="container-xl fixed-top discount">
          <h2>be@me 隱形牙套限時優惠: $14,980 送 $4,385 美白牙齒套裝 (限量 50 套)</h2>
          <router-link to="/zh-en/about">
            <span
              >立即體驗限時優惠<img src="@/img/arrow.png" alt="" /></span
          ></router-link>
        </div>
    
        <Navigation style="top: 40px"/>
        <div class="container-xl top payment-container">
        <div class="payment-img-wrapper">
            <img src="../img/star_big.png" alt="star big">
            <img src="../img/star_small.png" alt="star small" class="left-star-small">
            <img src="../img/success.svg" alt="success">
            <img src="../img/star_medium.png" alt="star medium" class="right-star-medium">
            <img src="../img/star_small.png" alt="star small">
            <img src="../img/star_xs.png" alt="star xs" class="right-star-xs">
        </div>
            <h2>您的付款已成功</h2>
            <p>感謝您的付款。</p>
            <div class="bill">
                <span>發票編號:</span>
                <span>INV10012</span>
            </div>
            <div class="bill">
                <span>總量:</span>
                <span>HKD 169.95</span>
            </div>
            <div class="bill">
                <span>付款類型:</span>
                <span>Installment</span>
            </div>
        </div>
        <Bottom/>
    </div>
</template>
    
<script>
    import Navigation from "@/components/Navigation.vue";
    import Bottom from "@/components/Bottom.vue";
    
    export default{
      components: {
        Navigation,
        Bottom
      },
      
      methods: {
        jump() {
          this.$router.push("/about");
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
  font-family: 'GenSenMaruGothicTW-Bold';
  margin-top: 12px;
  margin-left: 35%;
}
.discount > a {
  margin-top: 8px;
  margin-left: auto;
  padding-right: 2rem;
}
.discount > a > span {
  font-weight: 700;
  font-family: "GenSenMaruGothicTW-Heavy";
}
.discount > a > span > img {
  width: auto;
  padding-bottom: 2px;
}

.beame_payment .payment-container h2{
    font-family: 'GenSenMaruGothicTW-Heavy';
}

.beame_payment .payment-container p,
.beame_payment .payment-container > .bill span:first-of-type{
    font-family: 'GenSenMaruGothicTW-Medium';
}

.beame_payment .payment-container > .bill span:last-of-type{
    font-family: 'GenSenMaruGothicTW-Bold';
}

.beame_payment .payment-container p{
    padding-bottom: 1rem;
    border-bottom: dotted #00E467;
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