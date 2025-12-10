import React, { useState, useEffect, useRef } from "react";

import styles from './Requirements.module.css'
import outputStyles from '../../../styles/output.module.css'
import pagination from '../Pagination.module.css'
import common from '../Common.module.css'


import AddRequirement from './Add Requirement/AddRequirement'
import EditReq from "./Edit Requirement/EditReq";

import maximise from "../../../icons/maximise-frame.png";
import up from "../../../icons/up-vector.png";
import search from "../../../icons/search-normal.png";
import right from "../../../icons/chevron-right.png";
import left from "../../../icons/chevron-left (2).png";
import titleReq from "../../../icons/ReqTitle.png";
import parent from "../../../icons/parentmodule.png";
import phase from "../../../icons/phaseicon.png";
import exp from "../../../icons/expicon.png";


const data = [
  {
    title: "ثبت نام",
    parent: "ماژول احراز هویت",
    child: "ماژول پروفایل کاربری",
    phase: "فاز 1",
    description: "مسئول دریافت اطلاعات کاربر (مثل نام، ایمیل، رمز عبور) و ایجاد حساب کاربری جدید در سیستم",
  },
  {
    title: "کامنت",
    parent: "ماژول محتوا",
    child: "ماژول مدیریت گزارش",
    phase: "فاز 2",
    description: "به کاربران اجازه می‌دهد پس از ورود به سیستم، نظرات خود را برای محتواها ثبت، ویرایش یا حذف کنند.",
  }

]

const TableComponent = ({ data, currentPage, rowsPerPage }) => {

  //=====================================================================
  // شماره سطر ها در هر صفحه

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = data.slice(indexOfFirstRow, indexOfLastRow);

  //=====================================================================
  // چک باکس ها

  // to handle all rows selected
  const handleHeaderCheckboxChange = () => {
    setAllClicked(!allClicked); // تغییر مقدار هدر
    if (!allClicked) {
      setSelectedRows(data.map((_, index) => index)); // انتخاب همه
    } else {
      setSelectedRows([]); // غیرفعال‌سازی همه
    }
  };

  // To handle each row selected
  const [selectedRows, setSelectedRows] = useState([]); // ذخیره سطرهای انتخاب‌شده
  const [allClicked, setAllClicked] = useState(false); // وضعیت چک‌باکس هدر
  function clickedRow(index) {
    if (selectedRows.includes(index)) {
      setAllClicked(false);
      setSelectedRows(selectedRows.filter((rowIndex) => rowIndex !== index));
    } else {
      setSelectedRows([...selectedRows, index]);
      if (selectedRows.length + 1 === data.length) {
        setAllClicked(true);
      }
    }
  }

  //=====================================================================
  // باتن سه نقطه سطرها
  const [openMenuRow, setOpenMenuRow] = useState(null); // ذخیره شناسه سطر منوی باز

  // باز شدن منو
  const toggleMenu = (index) => (event) => {
    event.stopPropagation();
    setOpenMenuRow((prev) => (prev === index ? null : index)); // باز و بسته کردن منو برای سطر خاص
  };

  // بسته شدن منو
  const closeMenu = (event) => {
    setOpenMenuRow(null); // بستن تمامی منوها
  };

  const [showEditReq, setShowEditReq] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null); // ذخیره ایندکس موردنظر


  // ویرایش نیازمندی
  const handleEditReq = (index) => (event) => {
    event.stopPropagation(); // جلوگیری از propagation کلیک به والدها
    setActiveIndex(index); // ذخیره ایندکس گزینه
    setShowEditReq(true);
  }

  // بستن مدال ویرایش
  const handleCloseModal = () => {
    setActiveIndex(null); // ریست کردن ایندکس
    setShowEditReq(false);
  };

  // حذف نیازمندی
  const RemoveReq = (index) => (event) => {

  }

  return (

    <div>


      <table class={`${styles.table} ${outputStyles.font_arabic_medium}`} id={styles.requirement_table}>
        {/* <!-- شروع هدر جدول --> */}
        <thead>
          <tr>
            <th class={styles.col1}>
              <div class={styles.header_row_container}>
                <label class={styles.checkbox}>
                  <input type="checkbox" class={styles.hidden_checkbox} checked={allClicked}
                    onChange={handleHeaderCheckboxChange} />
                  <span class={styles.checkmark}></span>
                  ردیف
                </label>
              </div>
            </th>
            <th class={styles.col2}>
              <div class={styles.t_header_container}>
                <img src={titleReq} alt="h_title_icon" />
                <label>عنوان</label>
              </div>
            </th>
            <th class={styles.col2}>
              <div class={styles.t_header_container}>
                <img src={parent} alt="h_parent_icon" />
                <label>ماژول پدر</label>
              </div>
            </th>
            <th class={styles.col2}>
              <div class={styles.t_header_container}>
                <img src={parent} alt="h_child_icon" />
                <label>ماژول فرزند</label>
              </div>
            </th>
            <th class={styles.col2}>
              <div class={styles.t_header_container}>
                <img src={phase} alt="h_phase_icon" />
                <label>فاز</label>
              </div>
            </th>
            <th class={styles.col2}>
              <div class={styles.t_header_container}>
                <img src={exp} alt="h_exp_icon" />
                <label>توضیحات</label>
              </div>
            </th>
            <th class={styles.col3}>
              <div class={styles.t_header_container}>
                عملیات
              </div>
            </th>
          </tr>
        </thead>
        {/* <!-- پایان هدر --> */}

        {/* <!-- شروع tbody --> */}
        <tbody>
          {/* <!-- سطر اول--> */}
          {currentRows.map((row, index) => (
            <tr>
              <td>
                <div class={styles.checkbox_container}>
                  <label class={styles.checkbox}>
                    <input type="checkbox" class={styles.hidden_checkbox} checked={selectedRows.includes(index)} // بررسی وضعیت انتخاب
                      onChange={() => clickedRow(index)} />
                    <span class={styles.checkmark}></span>
                    {indexOfFirstRow + index + 1}
                  </label>
                </div>
              </td>
              <td>
                <span>{row.title}</span>
              </td>
              <td>
                <span>{row.parent}</span>
              </td>
              <td>
                <span>{row.child}</span>
              </td>
              <td>
                <span>{row.phase}</span>
              </td>
              <td>
                <span class={styles.td_explanation}>{row.description}</span>
              </td>
              <td>

                {/* <!-- منوی سه نقطه و دکمه ها div --> */}
                <div class={styles.menu_container}>
                  {/* <!-- دکمه سه نقطه  --> */}
                  <button class={styles.three_dotsRowRequirement} onClick={toggleMenu(index)}>
                    ...
                  </button>
                  {openMenuRow === index && (
                    <div class={styles.dropdown_RowRequirement} style={{ display: "block" }} id="dropdownRowRequirement">
                      <ul>
                        <li onClick={handleEditReq(index)}>ویرایش</li>
                        <li onClick={RemoveReq(index)}>حذف</li>
                      </ul>
                      {showEditReq && activeIndex === index && (
                        <EditReq data={currentRows[activeIndex]} onClickClose={handleCloseModal}/>
                      )}
                    </div>

                  )}

                </div>
              </td>
            </tr>
          ))}
        </tbody>
        {/* <!-- پایان بادی --> */}
      </table>
    </div>
  )
}

const Pagination = ({ totalPages, currentPage, handlePageChange }) => {
  return (
    <div className={pagination.pagination}>

      <div class={pagination.previous_page_container}>
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <img src={right} alt="icon" />
        </button>
        <span
          class={`${pagination.span_pre_next_page} ${outputStyles.font_arabic_medium} ${outputStyles.font_semibold}`}
        >
          صفحه قبل
        </span>
      </div>

      <div class={pagination.pagination_items}>
        {Array.from({ length: totalPages }, (_, i) => (
          <a
            key={i + 1}
            href="#"
            className={currentPage === i + 1 ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(i + 1);
            }}
          >
            {i + 1}
          </a>
        ))}
      </div>



      <div class={pagination.next_page_container}>
        <span
          class={`${pagination.span_pre_next_page} ${outputStyles.font_arabic_medium} ${outputStyles.font_semibold}`}
        >
          صفحه بعد
        </span>
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <img src={left} alt="icon" class={pagination.left} />
        </button>
      </div>


    </div>
  );
};

export default function Requirements() {

  //  نشان دادن داده ها در سطر ها

  const [currentPage, setCurrentPage] = useState(1);
  const [showAllRows, setShowAllRows] = useState(false); // وضعیت نمایش تمام سطرها

  const rowsPerPage = showAllRows ? data.length : 5; // تعداد داده‌های هر صفحه بر اساس وضعیت
  const totalPages = Math.ceil(data.length / rowsPerPage);

  const handlePageChange = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  //==========================================================================================
  // باتن سه نقطه
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = (event) => {
    event.stopPropagation();
    setIsMenuOpen((prev) => !prev);
  };
  const closeMenu = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setIsMenuOpen(false);
    }
  };
  //==========================================================================================
  // باتن جدید

  const [showAddReq, setShowAddReq] = useState(false);

  const onClickNewReq = (event) => {
    setShowAddReq(true); // نمایش کامپوننت AddPhase
  }

  // بستن کامپوننت AddPhase
  const handleCloseReq = () => {
    setShowAddReq(false);
  };

  useEffect(() => {
    window.addEventListener("click", closeMenu);
    return () => {
      window.removeEventListener("click", closeMenu);
    };
  }, []);

  //============================================================================
    // دکمه کامل نشان دادن جدول
    const [isMax, setIsMax] = useState(false);
  
    const handleMaximise = (event) => {
      setIsMax(true);
      setShowAllRows((prev) => !prev); // تغییر وضعیت نمایش تمام سطرها
    };
  
    const handleMinimise = (event) => {
      setShowAllRows((prev) => !prev); // تغییر وضعیت نمایش تمام سطرها
      setIsMax(false);
    }


  return (
    <div class={`${styles.main_container} ${outputStyles.font_arabic_medium}`}>

      {/* <!-- نیازمندی div --> */}
      <div class={styles.div_req}>

      {!isMax && (
          <button onClick={handleMaximise}>
            <img src={maximise} class={styles.maximise} />
          </button>
        )}
        <h2 class={`${styles.req} ${outputStyles.font_arabic_bold}`}>
          لیست نیازمندی ها
        </h2>
      </div>
      {/* <!----> */}

      {/* <!-- div محتوای اصلی شامل جدول و سرچ بار --> */}
      <div class={styles.main_content}>

        {/* <!-- div شامل سرچ بار و باتن افزودن --> */}
        <div class={styles.div_btn_search}>

          {/* <!-- div سرچ بار --> */}
          <div class={styles.div_relative}>
            <input class={styles.search} type="text" placeholder="اینجا جست و جو کنید..." />
            <span class={styles.span_search}>
              <button>
                <img src={search} alt="Search Icon" class={styles.icon_search} />
              </button>
            </span>
            {/* <!-- add button --> */}
            <button class={styles.btn_new} onClick={onClickNewReq}>
              + جدید
            </button>
            {showAddReq && (
              <AddRequirement onClickClose={handleCloseReq} />
            )

            }
            {/* <!----> */}
          </div>
          {/* <!----> */}

          {/* <!-- منوی سه نقطه و دکمه ها div --> */}
          <div class={styles.menu_container}>

            {/* <!-- دکمه سه نقطه  --> */}
            <button class={styles.three_dotsRequirement} onClick={toggleMenu}>
              ...
            </button>

            {isMenuOpen && (
              <div class={styles.dropdown_menuTableRequirement} style={{ display: "block" }} id="menuTableRequirement">
                <ul>
                  <li>خروجی گرفتن به فرمت <span>word</span></li>
                  <li>خروجی گرفتن به فرمت <span>PDF</span></li>
                  <li>خروجی گرفتن به فرمت <span>DB</span></li>
                  <li>حذف ردیف های انتخاب شده</li>
                </ul>
              </div>
            )}

          </div>
        </div>
        {/* <!-- div پایان شامل سرچ بار و باتن افزودن --> */}

        {/* <!-- شروع جدول نیازمندی --> */}
        <TableComponent
          data={data}
          currentPage={currentPage}
          rowsPerPage={rowsPerPage}
        />
        {/* <!-- پایان جدول --> */}

        {/* <!-- Pagination --> */}
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          handlePageChange={handlePageChange}
        />
        {/* <!-- پایان pagination --> */}

        {isMax && (
          <div class={common.btn_up_container}>
            <button class={common.btn_go_up} onClick={handleMinimise}>
              <img class={common.icon_go_up} src={up} alt="up-vector" />
            </button>
          </div>
        )}
      </div>
      {/* <!-- div پایان محتوای اصلی شامل جدول و سرچ بار --> */}
    </div>
  )
}