<template>
    
  </template>

<script>
export default {
  data: () => ({
    loading: false
  }),
  methods: {
    start() {
      this.loading = true
    },
    finish() {
      this.loading = false
    }
  }
}
</script>

<style scoped>
.loading-page {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgb(5 0 0 / 79%);
  text-align: center;
  padding-top: 200px;
  font-size: 30px;
  font-family: 'Omnium-ExtraBold';
  z-index:9999;
}
</style>