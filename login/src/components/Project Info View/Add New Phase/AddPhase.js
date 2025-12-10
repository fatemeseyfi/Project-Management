import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';

import '@majidh1/jalalidatepicker/dist/jalalidatepicker.min.css';
import "@majidh1/jalalidatepicker";

import styles from './AddPhase.module.css'
import outputStyles from '../../../styles/output.module.css'

import close from "../../../icons/close_modal.png";
import calendar from "../../../icons/calendar (1).png";


export default function AddPhase({ onClickClose }) {

  // نمایش تقویم جلالی
  useEffect(() => {
    window.jalaliDatepicker.startWatch({
      minDate: "today",  // نمایش تاریخ از امروز
      maxDate: "1440/05/10",  // نمایش تاریخ تا 1400/05/10
      time: false,  // امکان انتخاب تاریخ و زمان
    });
  }, []);

  //=============================================================
  // دکمه افزودن فاز. اطلاعات فاز جدید در دیتابیس ذخیره میشود

  const [newPhase, setNewPhase] = useState({
    name: "",
    status: "",
    date: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewPhase({
      ...newPhase,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // جلوگیری از رفرش شدن صفحه

    // ذخیره اطلاعات در دیتابیس

  };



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
      <form onSubmit={handleSubmit}>

        <div class={`antialiased  ${outputStyles.font_arabic_medium}`}>

          {/* <!-- start modal --> */}
          <div class={styles.modal} id="mainModal">
            <div class={styles.modal_box}>
              {/* <!-- باتن خروج --> */}
              <button class={styles.modal_close} id="closeModalBtn" onClick={onClickClose}>
                <img src={close} alt="icon" class={styles.icon_close} />
              </button>

              {/* <!-- افزودن فاز جدید div --> */}
              <div class={`${styles.modal_title} ${outputStyles.font_arabic_medium}`}>
                <span class={styles.modal_title_span}>افزودن فاز جدید</span>
              </div>
              {/* <!-- پایان تایتل بالایی و دکمه سه نقطه --> */}

              {/* <!-- اطلاعات پایه div --> */}
              <div class={styles.modal_info}>

                {/* <!-- عنوان فاز div --> */}
                <div class={styles.modal_info_container}>
                  <label for="phase_title">عنوان</label>
                  <input type="text" id="phase_title" name="name" value={newPhase.name} onChange={handleChange} />
                </div>

                {/* <!-- زمان پیش بینی شده  div --> */}
                <div class={styles.modal_date_info_container}>
                  <label for="phase_due">زمان پیش بینی شده</label>
                  <div class={`relative`}>
                    <input type="text" class={styles.modal_date_input} id="phase_due" name="date" value={newPhase.date} onChange={handleChange} placeholder="DD/MM/YYYY" readonly data-jdp />
                    <span class={styles.span_calendar}>
                      <button id="datepicker_button">
                        <img src={calendar} alt="Calendar Icon" class={styles.calendar} />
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
                  <select name="status" id="phase_status" value={newPhase.status} onChange={handleChange}>
                    <option value="انتخاب کنید">انتخاب کنید</option>
                    <option value="در حال انجام">در حال انجام</option>
                    <option value="خاتمه یافته">خاتمه یافته</option>
                    <option value="توقف یافته">توقف یافته</option>
                    <option value="بک لاگ">بک لاگ</option>
                  </select>
                </div>
                <div class={styles.modal_button_container}>
                  <button type="submit" class={`${styles.modal_btn_apply} ${outputStyles.font_arabic_light}`}>افزودن فاز</button>
                </div>
              </div>
              {/* <!-- پایان اطلاعات پایه div --> */}

            </div>
          </div>
          {/* <!-- end modal --> */}
        </div>
      </form>
    </>
  )
}