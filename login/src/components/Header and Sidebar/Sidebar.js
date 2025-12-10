import React from 'react';
import sidebar from './Sidebar.module.css';
import outputStyles from '../../styles/output.module.css';
import prjNegar from "../../icons/projectNegar.png";
import home_gray from "../../icons/home-gray.png";
import projects from "../../icons/projects.png";
import tasks from "../../icons/tasks.png";
import users from "../../icons/users.png";
import report from "../../icons/report.png";
import calendar from "../../icons/calendar.png";
import profile from "../../icons/profile.jfif";
import status from "../../icons/status.png";
import frame from "../../icons/Frame 1000001439.png";
import { Helmet } from 'react-helmet';


export default function Sidebar() {
  return (
    <>

      <div class={sidebar.sidebar_div}>
        <div class={sidebar.sidebar}>

          <div class={sidebar.sidebar_top}>
            <h1 className={`${sidebar.sidebar_header} ${outputStyles.font_saba}`}>
              <img class={sidebar.sidebar_header_icon} src={prjNegar} alt="icon" />
              <span>پروژه نگار</span>
            </h1>

            <ul className={`${outputStyles.font_arabic_medium} ${outputStyles.font_semibold}`}>
              <li id="item_dashboard" class={sidebar.sidebar_item}>
                <img class={sidebar.sidebar_icon} src={home_gray} alt="icon" />
                <span class={sidebar.sidebar_text}>داشبورد</span>
              </li>

              <li id="item_projects" class={sidebar.sidebar_item}>
                <img class={sidebar.sidebar_icon} src={projects} alt="icon" />
                <span class={sidebar.sidebar_text}>پروژه ها</span>
              </li>

              <li id="item_tasks" class={sidebar.sidebar_item}>
                <img class={sidebar.sidebar_icon} src={tasks} alt="icon" />
                <span class={sidebar.sidebar_text}>وظایف</span>
              </li>

              <li id="item_users" class={sidebar.sidebar_item}>
                <img class={sidebar.sidebar_icon} src={users} alt="icon" />
                <span class={sidebar.sidebar_text}>کاربران</span>
              </li>

              <li id="item_calendar" class={sidebar.sidebar_item}>
                <img class={sidebar.sidebar_icon} src={calendar} alt="icon" />
                <span class={sidebar.sidebar_text}>تقویم</span>
              </li>
            </ul>
          </div>

          {/* <!--sidebar card--> */}
          <div className={`${sidebar.profile_card} ${outputStyles.font_arabic_medium} mx-auto `}>
    
            <div class={`relative inline-block`}>
              {/* <!-- عکس پروفایل --> */}
              <img id="img_sidebar_profile" src={profile} class={sidebar.sidebar_profile} alt="icon" />

              {/* <!-- وضعیت آنلاین بودن --> */}
              <img id="img_sidebar_status" class={sidebar.sidebar_status} src={status} alt="icon" />
            </div>

              {/* <!-- ایمیل و نام کاربر به صورت span تعریف شده --> */}
              <div class={sidebar.sidebar_userinfo}>
                  <span class={sidebar.span_sidebar_username} id="sidebar_username">الهام جعفری</span>
                  <span class={sidebar.span_sidebar_email} id="sidebar_email">ٍElhamjaafari@gmail.com</span>
              </div>

              {/* <!-- منوی همبرگر --> */}
              <div class={sidebar.sidebar_menu_container}>       
                  <button id="btn_sidebar_hamburger">
                    <img src={frame} alt="icon"/>
                  </button>

                  <div class={sidebar.sidebar_dropdown_menu} id="sidebar_down_Menu">
                    <ul>
                        <li>حساب کاربری</li>
                        <li>تغییر رمز عبور</li>
                        <li>خروج</li>
                    </ul>
                  </div>                
              </div>
          </div>
        </div>
      </div>
    </>
  );
}
