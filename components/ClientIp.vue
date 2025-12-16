<template>
</template>
  
  
  <script>
    import { sendClientIp } from "@/api/outpatient";
import { osName } from 'mobile-device-detect';
  export default {
    
    name: "clientip",
    data() {
      return {
        clientIp:'',
        clientOs:'',
      };
    },
    watch:{
    clientIp(val){
      if(val){
        var uresData = {
          client_ip: val,
          client_os: this.clientOs,
        };
        sendClientIp(uresData).then((res)=>{
            
        });
      }
    }
  },
    mounted() {
        fetch('https://api.ipify.org?format=json')
.then(x => x.json())
.then(({ ip }) => {
  this.clientIp = ip;
});
this.clientOs = osName;
    },
    methods: {
      
    },
  };
  </script>
  
  
  