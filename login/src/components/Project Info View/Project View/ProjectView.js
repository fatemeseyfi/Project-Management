import React, { useState, useEffect, useRef } from "react";

import styles from './ProjectView.module.css'
import outputStyles from '../../../styles/output.module.css'
import common from '../Common.module.css'

import maximise from "../../../icons/maximise-frame.png";
import textbadge from "../../../icons/Text badge.png";

export default function ProjectView({projectData, handleEdit}) {

   const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const [status , setStatus] = useState(projectData.status);

  const toggleMenu = (event) => {
    event.stopPropagation();
    setIsMenuOpen((prev) => !prev);
  };
  const closeMenu = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setIsMenuOpen(false);
    }
  };


  useEffect(() => {
    window.addEventListener("click", closeMenu);
    return () => {
      window.removeEventListener("click", closeMenu);
    };
  }, []);


  const handleFinish = (event) => {
    setStatus('خاتمه یافته');
  }
  const handleStop = (event) => {
    setStatus('متوقف شده')
  }
  const handleStart = (event) => {
    setStatus('در حال انجام')
    
  }
  const handleRemove = (event) => {
    setStatus('حذف شده')

  }



  return (
    <div class={`${styles.main_container} ${outputStyles.font_arabic_medium}`}>

      {/* <!-- نام پروژه و دکمه ادیت div --> */}
      <div class={styles.div_prj_title}>

        {/* <!-- نام پروژه div --> */}
        <div class={styles.div_prj_name}>
          <img src={maximise} class={styles.maximise} />
          <span class={styles.para_prj_name}>{projectData.name} </span>
        </div>

        {/* <!-- منوی سه نقطه و دکمه ها div --> */}
        <div className={common.menu_container}>

          {/* <!-- دکمه سه نقطه  --> */}
          <button className={common.three_dots} onClick={toggleMenu}>
            ...
          </button>
          {isMenuOpen && (
            <div className={`${common.dropdown_menu}`} style={{ display: "block" }}>
              <ul>
                <li className={styles.dropdown_menu_item} onClick={handleEdit}>ویرایش</li>
                <li className={styles.dropdown_menu_item} onClick={handleRemove}>حذف</li>
                <li className={styles.dropdown_menu_item} onClick={handleStart}>شروع</li>
                <li className={styles.dropdown_menu_item} onClick={handleStop}>توقف</li>
                <li className={styles.dropdown_menu_item} onClick={handleFinish}>خاتمه دادن</li>

              </ul>
            </div>
          )}
        </div>
      </div>

      {/* <!-- توضیح زیر نام پروژه  div --> */}
      <div class={styles.project_description}>
        <span>{projectData.description} </span>
      </div>

      {/* <!-- اطلاعات پروژه div --> */}
      <div class={styles.div_prj_info}>
        {/* <!-- وضعیت پروژه div --> */}
        <div class={styles.div_info}>
          <div class={styles.information_div}>وضعیت</div>
          <div class={styles.div_status}>
            <img src={textbadge} alt="Status Badge" class={styles.img_status} />
            <span>
              {
                status
             }
             </span>
          </div>
        </div>

        {/* <!-- نام مالک div --> */}
        <div class={styles.div_info}>
          <div class={styles.information_div}>مالک</div>
          <span class={styles.information_span}> {projectData.owner}</span>
        </div>

        {/* <!-- مدیر پروژه div --> */}
        <div class={styles.div_info}>
          <div class={styles.information_div}>مدیر پروژه</div>
          <span class={styles.information_span}>{projectData.projectManager}</span>
        </div>

        {/* <!-- موعد انجام div --> */}
        <div class={styles.div_info}>
          <div class={styles.information_div}>موعد انجام</div>
          <span class={styles.information_span}>{projectData.dueDate}</span>
        </div>

        {/* <!-- اولویت div --> */}
        <div class={styles.div_info}>
          <div class={styles.information_div}>اولویت</div>
          <span class={styles.information_span}>{projectData.priority}</span>
        </div>
      </div>
    </div>
  )

}