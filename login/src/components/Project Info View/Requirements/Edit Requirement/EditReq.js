import React from "react";
import { Helmet } from 'react-helmet';

import styles from './EditReq.module.css'
import outputStyles from '../../../../styles/output.module.css'

import close from "../../../../icons/close_modal.png";
import edit from "../../../../icons/edit.png";

export default function EditReq({data, onClickClose}) {

  // باتن ثبت تغییرات نیازمندی
  const handleRegister =(event)=>{
    // ثبت تغییرات در سطر مخصوص داده data که از صفحه requirements آمده
    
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
        <div class={styles.edit_modal} id="mainModal">
          <div class={styles.modal_box}>
            {/* <!-</div>- باتن خروج --> */}
            <button class={styles.modal_close} id="closeModalBtn" onClick={onClickClose}>
              <img src={close} alt="icon" class={`w-[32px] h-[32px]`} />
            </button>

            {/* <!--   ادیت نیازمندی div --> */}
            <div class={`${styles.modal_title} ${outputStyles.font_arabic_medium}`}>
              <img src={edit} class={`h-[40px] w-[40px] ml-[16px]`} />
              <span class={styles.modal_title_span}>ویرایش نیازمندی</span>
            </div>
            {/* <!-- پایان تایتل بالایی و دکمه سه نقطه --> */}

            {/* <!-- اطلاعات پایه div --> */}
            <div class={styles.modal_info}>

              {/* <!-- عنوان نیازمندی div --> */}
              <div class={styles.modal_info_container}>
                <label for="req_title">عنوان</label>
                <input type="text" id="req_title" defaultValue={data.title}/>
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
                <select name="req_phase" id="req_phase" defaultValue={data.phase}>
                  <option value="انتخاب کنید">انتخاب کنید</option>
                  <option value="فاز 1">فاز 1</option>
                  <option value="فاز 2">فاز 2</option>
                  
                </select>
              </div>

              {/* <!-- توضیحات نیازمندی div --> */}
              <div class={styles.information_container_exp}>
                <label for="req_explainaing">توضیحات</label>
                <textarea id="req_explainaing" type="text" rows="5" defaultValue={data.description}></textarea>
              </div>

              <div class={styles.modal_button_container}>
                <button onClick={onClickClose} class={`${styles.modal_btn_cancel}  ${outputStyles.font_arabic_light}`}>انصراف</button>
                <button onClick={handleRegister} class={`${styles.modal_btn_apply}  ${outputStyles.font_arabic_light}`}>ثبت تغییرات</button>
              </div>
            </div>
            {/* <!-- پایان اطلاعات پایه div --> */}

          </div>
        </div>
      </body>
    </>
  )
}