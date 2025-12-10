import React, { useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';

import '@majidh1/jalalidatepicker/dist/jalalidatepicker.min.css';
import "@majidh1/jalalidatepicker";

import styles from './PhaseEdit.module.css'
import outputStyles from '../../../styles/output.module.css'

import close from "../../../icons/close_modal.png";
import calendar from "../../../icons/calendar (1).png";
import edit from "../../../icons/edit.png"


export default function PhaseEdit({ data, onClickClose }) {

  const modalRef = useRef(null); // ایجاد ارجاع به عنصر مدال

  // استفاده از useEffect برای اضافه کردن event listener
  useEffect(() => {
    // تابعی که در صورت کلیک بیرون از مدال، آن را می‌بندد
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClickClose(); // اگر کلیک خارج از مدال بود، آن را ببند
      }
    };
    // اضافه کردن event listener به کلیک در کل صفحه
    document.addEventListener('mousedown', handleClickOutside);

    // تمیز کردن event listener هنگام unmount شدن کامپوننت
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClickClose]);

  // نمایش تقویم جلالی
  useEffect(() => {
    window.jalaliDatepicker.startWatch({
      minDate: "today",  // نمایش تاریخ از امروز
      maxDate: "1440/05/10",  // نمایش تاریخ تا 1400/05/10
      time: false,  // امکان انتخاب تاریخ و زمان
    });
  }, []);

  //=============================================================
  // دکمه ادیت فاز. اطلاعات فاز  در دیتابیس ذخیره میشود
  const onClickUpdatePhase = (event) => {
    // ذخیره اطلاعات در دیتابیس
    event.stopPropagation();
    // to-do



  }


  return (
    <>
      <Helmet>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <style>
          {`body {
            direction: rtl;
            margin: 0;
            padding: 30px;
            overflow: auto;
        } `}
        </style>
      </Helmet>
      <body class={`antialiased  ${outputStyles.font_arabic_medium}`}>

        {/* <!-- start modal --> */}
        <div class={styles.modal} id="mainModal">
          <div class={styles.modal_box}>
            {/* <!-- باتن خروج --> */}
            <button class={styles.modal_close} id="closeModalBtn">
              <img src={close} alt="icon" class={styles.icon_close} />
            </button>

            {/* <!-- افزودن فاز جدید div --> */}
            <div class={`${styles.modal_title} ${outputStyles.font_arabic_medium}`}>
              <img src={edit} class={styles.icon_edit} />
              <span class={styles.modal_title_span}>ویرایش فاز</span>
            </div>
            {/* <!-- پایان تایتل بالایی و دکمه سه نقطه --> */}

            {/* <!-- اطلاعات پایه div --> */}
            <div class={styles.modal_info}>

              {/* <!-- عنوان فاز div --> */}
              <div class={styles.modal_info_container}>
                <label for="phase_title">عنوان</label>
                <input type="text" id="phase_title" defaultValue={data.name} />
              </div>

              {/* <!-- زمان پیش بینی شده  div --> */}
              <div class={styles.modal_date_info_container}>
                <label for="phase_due">زمان پیش بینی شده</label>
                <div class="relative">
                  <input type="text" class={styles.modal_date_input} id="phase_due" placeholder="DD/MM/YYYY" readonly data-jdp />
                  <span class={styles.span_calendar}>
                    <button id="datepicker_button">
                      <img src={calendar} alt="Calendar Icon" class={styles.icon_calendar} />
                    </button>
                  </span>
                </div>
              </div>

              {/* <!--  ماژولها div --> */}
              {/* <div class={styles.modal_info_container}>
                <label for="phase_module">ماژولها</label>
                <select name="phase_module" id="phase_module">
                  <option value="انتخاب کنید">انتخاب کنید</option>
                  <option value="ماژول 1">ماژول 1</option>
                  <option value="ماژول 2">ماژول 2</option>
                </select>
              </div> */}

              {/* <!-- وضعیت  div --> */}
              <div class={styles.modal_info_container}>
                <label for="phase_status">وضعیت</label>
                <select name="phase_status" id="phase_status">
                  <option value="انتخاب کنید">انتخاب کنید</option>
                  <option value="در حال انجام">در حال انجام</option>
                  <option value="خاتمه یافته">خاتمه یافته</option>
                  <option value="توقف یافته">توقف یافته</option>
                  <option value="بک لاگ">بک لاگ</option>
                </select>
              </div>
              <div class={styles.modal_button_container}>
                <button class={`${styles.modal_btn_cancel} ${outputStyles.font_arabic_light}`} onClick={onClickClose}>انصراف</button>
                <button class={`${styles.modal_btn_apply} ${outputStyles.font_arabic_light}`} onClick={onClickUpdatePhase}>ثبت تغییرات</button>
              </div>
            </div>
            {/* <!-- پایان اطلاعات پایه div --> */}

          </div>
        </div>
        {/* <!-- end modal --> */}



      </body>
    </>
  )
}