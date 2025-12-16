import request from '@/plugins/service'
import axios from "axios";


const controllerName = "outpatient"
/**
 * 获取所有门诊信息
 *
 */
export const getAllOutpatientCityInfo = (req) => {
  return request({
    url: `/${controllerName}/getAllOutpatientCityInfo?pageSize=100&language=2` + req,
    method: 'get'
  })
}
/**
 * 获取所有门诊信息
 * 英文版请求
 */
export const getAllOutpatientCityInfoen = (req) => {
  return request({
    url: `/${controllerName}/getAllOutpatientCityInfo?pageSize=100&language=3` + req,
    method: 'get'
  })
}

/**
 * 确定预约诊所  post请求  data是传入参数
 */
export function confirmAppointmentClinic(data) {
  return request({
    url: `/${controllerName}/confirmAppointmentClinic?language=2`,
    method: 'post',
    data: data
  })
}
/**
 * 确定预约诊所  post请求  data是传入参数
 * 英文版
 */
export function confirmAppointmentClinicen(data) {
  return request({
    url: `/${controllerName}/confirmAppointmentClinic?language=3`,
    method: 'post',
    data: data
  })
}


/**
 * 添加门诊信息
 */
export function addOutpatientInfo(data) {
  return request({
    url: `/${controllerName}/addOutpatientInfo`,
    method: 'post',
    data: data
  })
}
/**
 * 获取可预约时间
 */
export function getByIdOutpatientEnable(data) {
  return request({
    url: `/${controllerName}/getByIdOutpatientEnable`,
    method: 'post',
    data: data
  })
}
export function getAppointmentList(data) {
  return request({
    url: `/${controllerName}/getAppointmentList`,
    method: 'post',
    data: data
  })
}

export function saveActiveCamapign(data) {
  return request({
    url: `/save-activecampaign`,
    method: 'post',
    data: data
  })
}






const controllerLogin = "login"
/**
 * 登录信息
 */
export function login(data) {
  return request({
    // url: `/${controllerLogin}/login?language=2`,
    url: `/${controllerLogin}?language=2`,
    method: 'post',
    data: data
  })
}
/**
 * 改密码邮件
 */
export function sendMail(data) {
  return request({
    url: `/${controllerLogin}/sendMail?language=2`,
    method: 'post',
    data: data
  })
}
/**
 * 订阅邮件
 */
export function addMail(data) {
  return request({
    url: `/${controllerLogin}/addMail?language=2`,
    method: 'post',
    data: data
  })
}
/**
 * 订阅邮件
 * 英文版
 */
export function addMailen(data) {
  return request({
    url: `/${controllerLogin}/addMail?language=3`,
    method: 'post',
    data: data
  })
}







const controllerUser = "user"
/**
 * 重设密码
 */
export function resetPassword(data) {
  return request({
    url: `/${controllerUser}/resetPassword?language=2`,
    method: 'post',
    data: data
  })
}
/**
 * 重设密码
 * 英文版
 */
export function resetPassworden(data) {
  return request({
    url: `/${controllerUser}/resetPassword?language=3`,
    method: 'post',
    data: data
  })
}
/**
 * 修改个人信息
 */
export function updateMyInfo(data) {
  return request({
    url: `/${controllerUser}/updateMyInfo?language=2`,

    method: 'post',
    data: data
  })
}

/**
 * 获取个人信息。回显数据
 */
export function getUser() {
  return request({
    url: `/${controllerUser}/getMyInfo`,
    // url: `http://localhost:8088/user/getMyInfo`,
    method: 'get',
  })
}
/**
 * 获取个人信息。回显数据
 */
export function getReserve() {
  return request({
    url: `/${controllerUser}/getReserve`,
    // url: `http://localhost:8088/user/getMyInfo`,
    method: 'get',
  })
}

/**
 * 矫正进度图片
 * @returns {*}
 */
const controllerCorrection = "correction"
export function getCorrectionProgress() {
  return request({
    // url: `/${controllerCorrection}/getMyInfo`,
    url: `/${controllerCorrection}/getCorrectionProgress`,
    method: 'get',
  })
}
export function getCorrectionProgressSort() {
  return request({
    // url: `/${controllerCorrection}/getMyInfo`,
    url: `/${controllerCorrection}/getCorrectionProgressSort`,
    method: 'get',
  })
}
export function getCorrectionProgressSortall() {
  return request({
    // url: `/${controllerUser}/getMyInfo`,
    url: `/${controllerCorrection}/getCorrectionProgressSort?all=1`,
    method: 'get',
  })
}

export function getLastUploadTimeByPosition() {
  return request({
    // url: `/${controllerUser}/getMyInfo`,
    url: `/${controllerCorrection}/getLastUploadTimeByPosition`,
    method: 'get',
  })
}
/**
 * 删除矫正进度图片
 */
export function delCorrectionProgress(data) {
  return request({
    url: `/${controllerCorrection}/delCorrectionProgress`,
    method: 'post',
    data: data
  })
}

export function delHistoryProgress(data) {
  return request({
    url: `/${controllerCorrection}/delHistoryProgress`,
    method: 'post',
    data: data
  })
}
/**
 * 上传用户头像
 */
export function uploadUserIcon(data) {
  return request({
    url: `/${controllerUser}/uploadUserIcon`,
    method: 'post',
    data: data
  })
}
/**
 * 获取医生，诊断
 */
export function getUserDiagnosis(data) {

  return request({
    url: `/${controllerUser}/getUserDiagnosis?language=2`,
    method: 'post',
    data: data
  })
}
/**
 * 获取医生，诊断
 * 英文版
 */
export function getUserDiagnosisen(data) {
  return request({
    url: `/${controllerUser}/getUserDiagnosis?language=3`,
    method: 'post',
    data: data
  })
}
/**
 * 第一次带牙套时间
 * 英文版
 */
export function updateFirstTime(data) {
  return request({
    url: `/${controllerUser}/updateFirstTime?language=2`,
    method: 'post',
    data: data
  })
}







const controllerOrder = "order"
/**
 * 购买商品用户信息
 */
export function pay(data) {
  return request({
    url: `/${controllerOrder}/pay?language=2`,
    method: 'post',
    data: data
  })
}
/**
 * 购买商品用户信息
 * 英文版
 */
export function payen(data) {
  return request({
    url: `/${controllerOrder}/pay?language=3`,
    method: 'post',
    data: data
  })
}
/**
 * 购买商品用户信息
 * 澳门版
 */
export function paymo(data) {
  return request({
    url: `/${controllerOrder}/pay?language=10`,
    method: 'post',
    data: data
  })
}
/**
 * 获取商品信息
 */
export function commodity(data) {
  return request({
    url: `/${controllerOrder}/commodity?id=1&language=2`,
    method: 'get',
    data: data
  })
}
/**
 * 获取商品信息
 * 英文版
 */
export function commodityen(data) {
  return request({
    url: `/${controllerOrder}/commodity?id=1&language=3`,
    method: 'get',
    data: data
  })
}
/**
 * 获取商品信息
 * 澳门版
 */
export function commoditymo(data) {
  return request({
    url: `/${controllerOrder}/commodity?id=1&language=10`,
    method: 'get',
    data: data
  })
}






const controllerQuestionnaire = "questionnaire"
/**
 * 问卷调查
 */
export function submitQuestionnaire(data) {
  return request({
    url: `/${controllerQuestionnaire}/submitQuestionnaire?language=2`,
    method: 'post',
    data: data
  })
}
/**
 * 问卷调查英文
 */
export function submitQuestionnaireen(data) {
  return request({
    url: `/${controllerQuestionnaire}/submitQuestionnaire?language=3`,
    method: 'post',
    data: data
  })
}

/**
 * 记录浏览量的接口
 */
export function intoQuestionnairePage(data) {
  return request({
    url: `/${controllerQuestionnaire}/intoQuestionnairePage`,
    method: 'post',
    data: data
  })
}

// Pages

// homepage
export function getHomePage() {
  return request({
    url: `/home-page`,
    method: 'get',
  })
}

export function getPage(page) {
  return request({
    url: `/${page}`,
    method: 'get',
  })
}

export function getFooter() {
  return request({
    url: `/footer`,
    method: 'get',
  });
}

//getclientIp
const controllerClientIP = "clientip"
export function sendClientIp(data) {
  return request({
    url: `/${controllerClientIP}`,
    method: 'post',
    data: data
  })
}
