import React, { useEffect } from 'react';

import '@majidh1/jalalidatepicker/dist/jalalidatepicker.min.css';
import "@majidh1/jalalidatepicker";

import styles from './ProjectEdit.module.css'
import outputStyles from '../../../styles/output.module.css'

import edit from "../../../icons/edit.png";
import calendar from "../../../icons/calendar (1).png";


export default function ProjectEdit({projectData, handleCancel}) {

  // نمایش تقویم جلالی
    useEffect(() => {
      window.jalaliDatepicker.startWatch({
        minDate: "today",  // نمایش تاریخ از امروز
        maxDate: "1440/05/10",  // نمایش تاریخ تا 1400/05/10
        time: false,  // امکان انتخاب تاریخ و زمان
      });
    }, []);
    
    //=============================================================================
    // باتن ثبت تغییرات جهت ذخیره در دیتابیس
    const handleRegister=()=>{

    }

  return (
    <div class={`${styles.main_container} ${outputStyles.font_arabic_medium}`}>

      {/* <!-- نام پروژه div --> */}
      <div class={styles.div_project_name}>
        <img src={edit} class={styles.icon_edit}/>
          <span class={styles.para_edit_prj}>ویرایش پروژه</span>
      </div>

      {/* <!-- اطلاعات پروژه div --> */}
      <div class={styles.div_prj_info} id={styles.project_info_container}>
        {/* <!-- عنوان پروژه div --> */}
        <div class={styles.information_container}>
          <label for="project_title">عنوان</label>
          <input type="text" id="project_title" />
        </div>

        {/* <!-- وضعیت پروژه div --> */}
        <div class={styles.information_container}>
          <label for="project_status">وضعیت</label>
          <select name="project_status" id="project_status" >
            <option value="انتخاب کنید">انتخاب کنید</option>
            <option value="در حال انجام">در حال انجام</option>
            <option value="توقف یافته">توقف یافته</option>
            <option value="خاتمه یافته">خاتمه یافته</option>
            <option value="بک لاگ">بک لاگ</option>
          </select>
        </div>

        {/* <!-- مالک پروژه div --> */}
        <div class={styles.information_container}>
          <label for="project_owner">مالک</label>
          <input type="text" id="project_owner"/>
        </div>

        {/* <!-- مدیر پروژه div --> */}
        <div class={styles.information_container}>
          <label for="project_manager">مدیر پروژه</label>
          <select name="project_manager" id="project_manager">
            <option value="انتخاب کنید">انتخاب کنید</option>
            <option value="مدیر 1">مدیر 1</option>
            <option value="مدیر 2">مدیر 2</option>
          </select>
        </div>

        {/* <!-- موعد انجام پروژه div --> */}
        <div class={styles.information_container} id={styles.project_info_container}>
          <label for="project_due">موعد انجام</label>
          <div class="relative">
            <input type="text" class={styles.date_input} id="project_due" placeholder="DD/MM/YYYY" data-jdp/>
              <span class={styles.span_icon}>
                <button id="datepicker_button">
                  <img src={calendar} alt="Calendar Icon" class={styles.icon_calendar}/>
                </button>
              </span>
          </div>
        </div>

        {/* <!-- اولویت پروژه div --> */}
        <div class={styles.information_container}>
          <label for="project_priority">اولویت</label>
          <select name="project_priority" id="project_priority">
            <option value="انتخاب کنید">انتخاب کنید</option>
            <option value="اولویت اول">اولویت اول</option>
            <option value="اولویت دوم">اولویت دوم</option>
            <option value="اولویت سوم">اولویت سوم</option>
          </select>
        </div>

        {/* <!-- توضیحات پروژه div --> */}
        <div class={styles.information_container_exp}>
          <label for="project_explainaing">توضیحات</label>
          <textarea id="project_explainaing" type="text" rows="5" ></textarea>
        </div>
      </div>

      {/* <!-- باتنها --> */}
      <div class={styles.button_container}>
        <button class={styles.btn_cancel_change} onClick={handleCancel}>انصراف</button>
        <button class={styles.btn_apply_change} onClick={handleRegister}>ثبت تغییرات</button>
      </div>
    </div>
  )
}