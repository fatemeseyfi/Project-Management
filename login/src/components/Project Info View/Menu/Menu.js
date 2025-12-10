import React from 'react'

import outputStyles from '../../../styles/output.module.css'
import styles from '../ProjectInfoView.module.css'

import home from "../../../icons/home-alt (1).png";
import left from "../../../icons/chevron-left (1).png";



export default function Menu(){

  return(
    <div class={`${styles.button_bar} ${outputStyles.font_semibold}`}>

            <button>
              <img class={styles.home} src={home} alt="icon" />
            </button>

            <img class={styles.left} src={left} alt="icon" />

            <button>
              <span class={styles.para_projects}>پروژه ها</span>
            </button>

            {/* <img class={styles.left} src={left} alt="icon" />

            <button>
              <span class={styles.para_projects}>پلتفرم مدیریت حمل و نقل لجستیک</span>
            </button> */}

            <img class={styles.left} src={left} alt="icon" />

            <button>
              <span class={styles.para_prj_info}>اطلاعات پروژه</span>
            </button>
          </div>
  )
}