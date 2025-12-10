import React from "react";
import { Helmet } from 'react-helmet';

import styles from './AddRequirement.module.css'
import outputStyles from '../../../../styles/output.module.css'

import close from "../../../../icons/close_modal.png";

export default function AddRequirement({ onClickClose }) {

  // باتن افزودن نیازمندی
  const onClickAddReq = (event)=>{
    // اطلاعات باید از فیلدها گرفته شده و به دیتابیس اضافه شود
    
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
            <button class={styles.modal_close} id="closeModalBtn" onClick={onClickClose}>
              <img src={close} alt="icon" class={`w-[32px] h-[32px]`} />
            </button>

            {/* <!-- افزودن نیازمندی جدید div --> */}
            <div class={`${styles.modal_title} ${outputStyles.font_arabic_medium}`}>
              <span class={styles.modal_title_span}>افزودن نیازمندی جدید</span>
            </div>
            {/* <!-- پایان   --> */}

            {/* <!-- اطلاعات پایه div --> */}
            <div class={styles.modal_info}>

              {/* <!-- عنوان نیازمندی div --> */}
              <div class={styles.modal_info_container}>
                <label for="req_title">عنوان</label>
                <input type="text" id="req_title" />
              </div>

              {/* <!--  ماژولها div --> */}
              <div class={styles.modal_info_container}>
                <label for="req_module">ماژول</label>
                <select name="req_module" id="req_module">
                  <option value="انتخاب کنید">انتخاب کنید</option>
                  <option value="ماژول 1">ماژول 1</option>
                  <option value="ماژول 2">ماژول 2</option>
                </select>
              </div>

              {/* <!--  فاز div --> */}
              <div class={styles.modal_info_container}>
                <label for="req_phase">فاز</label>
                <select name="req_phase" id="req_phase">
                  <option value="انتخاب کنید">انتخاب کنید</option>
                  <option value="فاز 1">فاز 1</option>
                  <option value="فاز 2">فاز 2</option>
                </select>
              </div>

              {/* <!-- توضیحات نیازمندی div --> */}
              <div class={styles.information_container_exp}>
                <label for="req_explainaing">توضیحات</label>
                <textarea id="req_explainaing" type="text" rows="5"></textarea>
              </div>

              <div class={styles.modal_button_container}>
                <button onClick={onClickAddReq} class={`${styles.modal_btn_apply}  ${outputStyles.font_arabic_light}`}>افزودن نیازمندی</button>
              </div>
            </div>
            {/* <!-- پایان اطلاعات پایه div --> */}

          </div>
        </div>
        {/* <!-- end modal -->   */}


      </body>
    </>
  )
}