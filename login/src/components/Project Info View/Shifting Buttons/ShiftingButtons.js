import React from "react";

import outputStyles from '../../../styles/output.module.css'
import styles from '../ProjectInfoView.module.css'


export default function ShiftingButtons() {
  return (
    <div class={`${styles.btn_shift} ${outputStyles.font_semibold}`}>

      <div>
        <button class={styles.btn_prj_info}>
          اطلاعات پروژه
        </button>
      </div>

      <div>
        <button class={styles.para_prj_info}>
          نیازمندی ها
        </button>
      </div>

      <div>
        <button class={styles.para_prj_info}>
          ماژول ها
        </button>
      </div>

      <div>
        <button class={styles.para_prj_info}>
          UC ها
        </button>
      </div>

      <div>
        <button class={styles.para_prj_info}>
          واژه نامه
        </button>
      </div>

      <div>
        <button class={styles.para_prj_info}>
          مستندات
        </button>
      </div>
    </div>
  )
}