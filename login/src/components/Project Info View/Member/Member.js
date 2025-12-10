import React, { useState, useEffect, useRef } from "react";
import { Helmet } from 'react-helmet';

import styles from './Member.module.css'
import progress from '../Step_ProgressBar.module.css'
import outputStyles from '../../../styles/output.module.css'

import close from "../../../icons/close_modal.png";
import maximise from "../../../icons/maximise-frame.png";
import memberImg from "../../../icons/p1.jfif";
import badge from "../../../icons/Text badge_green.png";
import progressImg from "../../../icons/step_progress.png";
import prof from "../../../icons/prof.jfif";
import unread from "../../../icons/unread.png";

const MemberOps = ({ data }) => {

  return (
    <div class={`${progress.timeline} ${outputStyles.font_arabic_medium}`}>

      {data.map((row, index) => (
        <div key={index} class={progress.timeline_item}>
          <div class={progress.timeline_icon}>
            <img src={progressImg} alt="icon" />
          </div>
          <div class={progress.timeline_container}>
            <div class={progress.timeline_date}>
              <span>
                {row.date}
              </span>
            </div>
            <div class={progress.timeline_read_content}>
              {row.unread && <img src={unread} class={styles.modal_unread_status} alt="icon" />}
              <img src={prof} class={progress.modal_profile} alt="icon" />
              <span class={progress.timeline_content_exp}>
                {row.stat}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Member({ member, handleEndCoop, handleClose }) {

  // باتن سه نقطه
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);


  const handleToggleMenu = (event) => {
    event.stopPropagation();
    setIsOpen((prev) => !prev);
  };
  const closeMenu = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };
  //=======================================================================
  // سابقه
  const handleHistory = (event) =>{
    event.stopPropagation();
  }

  // کامنت 
  const handleComment =(event) =>{
    event.stopPropagation();
  }

  useEffect(() => {
    window.addEventListener("click", closeMenu);
    return () => {
      window.removeEventListener("click", closeMenu);
    };
  }, []);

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
            <button className={styles.modal_close} id="closeModalBtn" onClick={handleClose}>
              <img src={close} alt="icon" class={styles.icon_close} />
            </button>

            {/* <!-- اسم و دکمه سه نقطه --> */}
            <div class={`${styles.modal_title} ${outputStyles.font_arabic_light}`}>
              {/* <!-- پایه div --> */}
              <div class={styles.div_title}>
                <img src={maximise} class={styles.modal_maximize_icon} />
                <span class={styles.modal_title_span}>{member.member_name}</span>
              </div>

              {/* <!-- منوی سه نقطه و دکمه ها div --> */}
              <div class={styles.modal_menu_container}>

                {/* <!-- دکمه سه نقطه  --> */}
                <button class={styles.modal_three_dots} onClick={handleToggleMenu}>
                  ...
                </button>
                {isOpen && (
                  <div class={styles.modal_dropdown_menu} style={{ display: "block" }} id="modaldropdownMenu">
                    <ul>
                      <li onClick={handleEndCoop}>پایان همکاری</li>
                    </ul>
                  </div>
                )}

              </div>
            </div>
            {/* <!-- پایان تایتل بالایی و دکمه سه نقطه --> */}

            <div class={styles.modal_info_container}>
              <img class={styles.modal_person_profile} src={member.profile} alt="profile" />

              {/* <!-- اطلاعات پایه div --> */}
              <div class={styles.modal_info}>
                {/* <!--  نقش div --> */}
                <div class={styles.modal_information_container}>
                  <div class={styles.modal_information_div}>نقش</div>
                  <span class={styles.modal_information_span}>{member.role}</span>
                </div>

                {/* <!--  سطح div --> */}
                <div class={styles.modal_information_container}>
                  <div class={styles.modal_information_div}>سطح</div>
                  <span class={styles.modal_information_span}>{member.level}</span>
                </div>

                {/* <!-- زمان آغاز همکاری div --> */}
                <div class={styles.modal_information_container}>
                  <div class={styles.modal_information_div}>زمان آغاز همکاری</div>
                  <span class={styles.modal_information_span}>{member.start}</span>
                </div>

                {/* <!-- زمان پایان همکاری div --> */}
                <div class={styles.modal_information_container}>
                  <div class={styles.modal_information_div}>زمان پایان همکاری</div>
                  <span class={styles.modal_information_span}>{member.end}</span>
                </div>

                {/* <!-- وضعیت div --> */}
                <div class={styles.modal_information_container}>
                  <div class={styles.modal_information_div}>وضعیت همکاری</div>
                  <div class={styles.modal_status_div}>
                    <img src={badge} alt="Status Badge" class={styles.modal_img_status} />
                    <span>{member.stat}</span>
                  </div>
                </div>
              </div>
              {/* <!-- پایان اطلاعات پایه div --> */}
            </div>

            {/* <!-- قسمت سابقه و کامنت modal  --> */}
            <div class={styles.modal_bottom_info}>

              {/* <!-- باتنهای سابقه و کامنت --> */}
              <div class={styles.modal_navigation_buttons}>
                <div>
                  <button class={styles.history} onClick={handleHistory}>
                    سابقه
                  </button>
                </div>
                <div>
                  <button class={styles.comment} onClick={handleComment}>
                    کامنت
                  </button>
                </div>
              </div>
              {/* <!-- پایان باتنهای سابقه و کامنت --> */}

              {/* <!-- سابقه --> */}
              <MemberOps data={member.history} />
              {/* <!-- پایان سابقه --> */}
            </div>
            {/* <!-- پایان قسمت سابقه و کامنت modal  --> */}
          </div>
        </div>
        {/* <!-- end modal --> */}



      </body>
    </>

  )
}