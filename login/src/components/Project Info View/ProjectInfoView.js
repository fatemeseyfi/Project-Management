import React, { useState } from "react";
import { Helmet } from 'react-helmet';

import Sidebar from '../Header and Sidebar/Sidebar'
import Header from '../Header and Sidebar/Header'
import ProjectView from './Project View/ProjectView';
import ProjectEdit from './Project Edit/ProjectEdit';
import Phases from './Phases/Phases'
import Members from './Team/Team';
import Menu from './Menu/Menu'
import ShiftingButtons from './Shifting Buttons/ShiftingButtons'

import common from './Common.module.css'
import inputStyles from './input.css';
import outputStyles from '../../styles/output.module.css'
import styles from './ProjectInfoView.module.css'
import Requirements from "./Requirements/Requirements";
import Dictionary from "./Dictionary/Dictionary";


export default function ProjectInfoView() {

  const [projectData, setProjectData] = useState({
    name: "مدیریت پروژه",
    description: "این پروژه با هدف برنامه‌ریزی، سازماندهی، هدایت و کنترل فعالیت‌ها برای دستیابی به اهداف مشخص در بازه زمانی تعیین‌شده طراحی شده است.",
    status: "بک لاگ",
    owner: "احسان شکیبا",
    projectManager: "امیر خسروی",
    dueDate: "1404/10/19",
    priority: "اولویت اول",
  });

  // مشاهده یا ویرایش پروژه 
  const [isEditing, setIsEditing] = useState(false);

  const onClickEdit = () => {
    setIsEditing(true); // تغییر به حالت ویرایش
  };

  const onClickCancel = () => {
    setIsEditing(false); // تغییر به حالت مشاهده
  }

  //================================================================
  // دیدن صفحات مختلف
  const [projectInfo, setProjectInfo] = useState(true);
  const [requirements, setRequirements] = useState(false);
  const [dictionary, setDictionary] = useState(false);

  const [isProjectInfoActive, setIsProjectInfoActive] = useState(true);
  const [isRequirementsActive, setIsRequirementsActive] = useState(false);
  const [isDictionaryActive, setIsDictionartActive] = useState(false);


  // دیدن پروژه و فاز ها و تیم
  const handleProjectInfo = (event) => {
    event.stopPropagation();
    setIsProjectInfoActive(true); // فعال کردن استایل دکمه "اطلاعات پروژه"
    setIsRequirementsActive(false); // غیرفعال کردن استایل دکمه "نیازمندی‌ها"
    setProjectInfo(true);
    setRequirements(false);
    setIsDictionartActive(false);
    setDictionary(false);
  }

  // دیدن نیازمندی ها
  const handleRequirements = (event) => {
    event.stopPropagation();
    setIsProjectInfoActive(false); // غیرفعال کردن استایل دکمه "اطلاعات پروژه"
    setIsRequirementsActive(true); // فعال کردن استایل دکمه "نیازمندی‌ها"
    setProjectInfo(false);
    setRequirements(true);
    setIsDictionartActive(false);
    setDictionary(false);
  }

  const handleDictionary = (event)=>{
    event.stopPropagation();
    setIsDictionartActive(true);
    setDictionary(true);
    setIsRequirementsActive(false);
    setRequirements(false);
    setIsProjectInfoActive(false);
    setProjectInfo(false);
  }

  return (
    <>
      <Helmet>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="stylesheet" href="./output.css" />
        <link rel="stylesheet" href="../Project_View/ProjectView.css" />
        <link rel="stylesheet" href="../Phase_View/PhaseTable.css" />
        <link rel="stylesheet" href="../Team_View/TeamTable.css" />
        <link rel="stylesheet" href="../Project_Common_Codes/Common.css" />
        <link rel="stylesheet" href="../Project_Common_Codes/Pagination.css" />
        <link rel="stylesheet" href="../Project_Common_Codes/header.css" />
        <link rel="stylesheet" href="../Project_Common_Codes/sidebar.css" />

        <style>
          {`body {
            direction: rtl;
          margin: 0;
          overflow: hidden;
        }`}
        </style>
      </Helmet>
      <div>
        {/* سایدبار */}
        <Sidebar />

        <div className={`${common.left_container} ${outputStyles.font_arabic_medium}`}>

          {/* <!-- navigation bar --> */}
          <Header />

          {/* <!-- navigation bar منوی زیر  --> */}
          <Menu />
          {/* <!-- پایان منوی زیر navigation bar --> */}

          {/* <!-- باتنهای جابه جایی بین صفحات مختلف --> */}
          <div class={`${styles.btn_shift} ${outputStyles.font_semibold}`}>

            <div>
              <button
                className={isProjectInfoActive ? styles.btn_prj_info : styles.para_prj_info}
                onClick={handleProjectInfo}>
                اطلاعات پروژه
              </button>
            </div>

            <div>
              <button
                className={isRequirementsActive ? styles.btn_prj_info : styles.para_prj_info}
                onClick={handleRequirements}>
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
              <button 
              className={isDictionaryActive ? styles.btn_prj_info : styles.para_prj_info}
              onClick={handleDictionary}>
                واژه نامه
              </button>
            </div>

            <div>
              <button class={styles.para_prj_info}>
                مستندات
              </button>
            </div>
          </div>          {/* <!-- پایان باتنهای جا به جایی بین صفحات مختلف --> */}

          {projectInfo && (
            <>
              {/* <!-- فرم اطلاعات پروژه --> */}
              {isEditing ? (
                <ProjectEdit projectData={projectData} handleCancel={onClickCancel} />
              ) : (
                <ProjectView projectData={projectData} handleEdit={onClickEdit} />
              )}
              {/* <!-- پایان فرم اطلاعات پروژه --> */}

              {/* <!-- شروع محتوای فاز --> */}
              <Phases />
              {/* <!-- پایان شروع محتوای فاز --> */}

              {/* <!-- شروع محتوای ممبر --> */}
              <Members />
              {/* <!-- پایان شروع محتوای ممبر -->  */}
            </>
          )}

          {requirements && (
            <>
              <Requirements />
            </>
          )}

          {dictionary && (
            <>
              <Dictionary />
            </>
          )

          }


        </div>




      </div>
    </>
  )
}