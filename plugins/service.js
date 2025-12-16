import axios from 'axios'

import {
  Message,
  Notification
} from 'element-ui' // 这里使用了element-ui的消息提示方法，也可自行定义

axios.defaults.headers['X-Requested-With'] = 'XMLHttpRequest'
axios.defaults.headers.post['Content-Type'] = 'text/plain;charset=UTF-8'
let service = axios.create({
  // 线上IP
  baseURL: 'http://localhost:8000/api',
  webURL: 'http://localhost:8000/',
  // baseURL: 'https://p201.visibleone.io/api/',
  // webURL: 'https://p201.visibleone.io/',

  // 本地IP
  // baseURL: 'http://172.20.5.39:8088/',
  timeout: 10000
})

// 请求拦截 可在请求头中加入token等
service.interceptors.request.use(config => {

  var data = JSON.parse(localStorage.getItem("data"))
  // 判断有没有token  没有就不带token发请求
  if (data == null) {
    return config
  }
  // 请求头中加入token
  let token = data.token
  if (token) {
    // config.headers.token = token
    config.headers.Authorization = `Bearer ${token}`

    return config
  }
}, error => {
  return Promise.reject(error)
})



// 响应拦截 对响应消息作初步的处理
service.interceptors.response.use(resp => {
  if (resp.data) {
    if (resp.data.code !== '200') {
      if (resp.data.code == -1) {
        localStorage.clear()
        location.href = "/sign"
      }
      if (resp.data.code !== '501') {
        Message({
          type: 'error',
          message: resp.data.message,
          duration: 5000
        })
      }
    }
    return {
      code: resp.data.code,
      data: resp.data.data,
      msg: resp.data.message
    }
  } else {
    return resp
  }
}, error => {
  if (error.response) {
    switch (error.response.states) {
      case 400: {
        if (error.response && error.response.data && error.response.data.message) {
          Notification.error({
            title: '400错误',
            message: error.response.data.message,
            duration: 5000,
            closable: true
          })
        }
        break
      }
    }
  }
})

export default service
