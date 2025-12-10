import React, { useState, useEffect, useRef } from "react";

import AddPhase from "../Add New Phase/AddPhase";
import PhaseEdit from "../Phase Edit/PhaseEdit";

import styles from './Phases.module.css'
import common from '../Common.module.css'
import outputStyles from '../../../styles/output.module.css'
import pagination from '../Pagination.module.css'

import maximise from "../../../icons/maximise-frame.png";
import search from "../../../icons/search-normal.png";
import right from "../../../icons/chevron-right.png";
import left from "../../../icons/chevron-left (2).png";
import calendar from "../../../icons/calendar (1).png";
import aperture from "../../../icons/aperture.png";
import up from "../../../icons/up-vector.png";

const data = [
  {
    name: "پایه",
    startDate: "18 فروردین، 1403",
    endDate: "18 اردیبهشت، 1403",
    reviewDate: "18 شهریور، 1403",
    priority: "1",
  },
  {
    name: "متوسطه",
    startDate: "19 فروردین، 1403",
    endDate: "19 اردیبهشت، 1403",
    reviewDate: "19 شهریور، 1403",
    priority: "2",
  },
  {
    name: "پیشرفته",
    startDate: "20 فروردین، 1403",
    endDate: "20 اردیبهشت، 1403",
    reviewDate: "20 شهریور، 1403",
    priority: "3",
  },
  {
    name: "پایه",
    startDate: "21 فروردین، 1403",
    endDate: "21 اردیبهشت، 1403",
    reviewDate: "21 شهریور، 1403",
    priority: "1",
  },
  {
    name: "متوسطه",
    startDate: "22 فروردین، 1403",
    endDate: "22 اردیبهشت، 1403",
    reviewDate: "22 شهریور، 1403",
    priority: "2",
  },
  {
    name: "پیشرفته",
    startDate: "23 فروردین، 1403",
    endDate: "23 اردیبهشت، 1403",
    reviewDate: "23 شهریور، 1403",
    priority: "3",
  },
  {
    name: "پایه",
    startDate: "24 فروردین، 1403",
    endDate: "24 اردیبهشت، 1403",
    reviewDate: "24 شهریور، 1403",
    priority: "1",
  },
  {
    name: "متوسطه",
    startDate: "25 فروردین، 1403",
    endDate: "25 اردیبهشت، 1403",
    reviewDate: "25 شهریور، 1403",
    priority: "2",
  },
  {
    name: "پیشرفته",
    startDate: "26 فروردین، 1403",
    endDate: "26 اردیبهشت، 1403",
    reviewDate: "26 شهریور، 1403",
    priority: "3",
  },
  {
    name: "پایه",
    startDate: "27 فروردین، 1403",
    endDate: "27 اردیبهشت، 1403",
    reviewDate: "27 شهریور، 1403",
    priority: "1",
  },
  {
    name: "متوسطه",
    startDate: "28 فروردین، 1403",
    endDate: "28 اردیبهشت، 1403",
    reviewDate: "28 شهریور، 1403",
    priority: "2",
  },
  {
    name: "پیشرفته",
    startDate: "29 فروردین، 1403",
    endDate: "29 اردیبهشت، 1403",
    reviewDate: "29 شهریور، 1403",
    priority: "3",
  },
  {
    name: "پایه",
    startDate: "30 فروردین، 1403",
    endDate: "30 اردیبهشت، 1403",
    reviewDate: "30 شهریور، 1403",
    priority: "1",
  },
  {
    name: "متوسطه",
    startDate: "31 فروردین، 1403",
    endDate: "31 اردیبهشت، 1403",
    reviewDate: "31 شهریور، 1403",
    priority: "2",
  },
  {
    name: "پیشرفته",
    startDate: "1 اردیبهشت، 1403",
    endDate: "1 خرداد، 1403",
    reviewDate: "1 مهر، 1403",
    priority: "3",
  },
  {
    name: "پایه",
    startDate: "1 تیر 1403",
    endDate: "1 خرداد، 1403",
    reviewDate: "1 مهر، 1403",
    priority: "3",
  },
  {
    name: "پیشرفته",
    startDate: "1 مرداد 1403",
    endDate: "1 خرداد، 1403",
    reviewDate: "1 مهر، 1403",
    priority: "3",
  },
];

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

  const toggleMenu = (index) => (event) => {
    event.stopPropagation();
    setOpenMenuRow((prev) => (prev === index ? null : index)); // باز و بسته کردن منو برای سطر خاص
  };

  const closeMenu = (event) => {
    setOpenMenuRow(null); // بستن تمامی منوها
  };
  //=====================================================================  
  // باتن های منو عملیات هر سطر
  const handleFinishPhase = (index) => (event)=>{
    event.stopPropagation();
    // to-do


  }

  const handleStartPhase = (index) => (event)=>{
    event.stopPropagation();
    // to-do

  }

  const handleRemovePhase = (index) => (event)=>{
    event.stopPropagation();
    // to-do

  }

  //========================================================
  // دکمه ادیت فاز 
  const [showEditPhase, setShowEditPhase] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null); // ذخیره ایندکس موردنظر

  const handleEditPhase = (index) => (event) => {
    event.stopPropagation(); // جلوگیری از propagation کلیک به والدها
    setActiveIndex(index); // ذخیره ایندکس گزینه
    setShowEditPhase(true);
  }

  const handleCloseEditPhase = async () => {
    setActiveIndex(null); // ابتدا ایندکس را ریست کن
    await new Promise((resolve) => setTimeout(resolve, 0)); // انتظار برای اعمال state
    setShowEditPhase(false); // سپس فاز ویرایش را ببند
  };


  useEffect(() => {
    window.addEventListener("click", closeMenu);
    return () => {
      window.removeEventListener("click", closeMenu);
    };
  }, []);

  return (

    <div>
      <table class={`${styles.table} ${outputStyles.font_arabic_medium}`} id={styles.table_phase}>
        {/* <!-- شروع هدر جدول --> */}
        <thead>
          <tr>
            <th class={styles.col1}>
              <div class={common.header_row_container}>
                <label class={common.checkbox}>
                  <input
                    type="checkbox"
                    class={common.hidden_checkbox}
                    checked={allClicked} // مقدار state برای چک‌باکس هدر
                    onChange={handleHeaderCheckboxChange} // استفاده از تابع

                  />
                  <span class={common.checkmark}></span>
                  ردیف
                </label>
              </div>
            </th>
            <th class={styles.col2}>
              <div class={styles.header_container}>
                <img src={aperture} alt="h-title-icon" />
                <label>عنوان فاز</label>
              </div>
            </th>
            <th class={styles.col3}>
              <div class={styles.header_container}>
                <img src={calendar} alt="h-time-icon" />
                <label>زمان پیش بینی شده</label>
              </div>
            </th>
            <th class={styles.col2}>
              <div class={styles.header_container}>
                <img src={calendar} alt="h-start-icon" />
                <label>زمان آغاز</label>
              </div>
            </th>
            <th class={styles.col2}>
              <div class={styles.header_container}>
                <img src={calendar} alt="h-end-icon" />
                <label>زمان پایان</label>
              </div>
            </th>
            <th class={styles.col2}>
              <div class={styles.header_container}>
                <img src={calendar} alt="h-priority-icon" />
                <label>اولویت</label>
              </div>
            </th>
            <th class={styles.col4}>
              <div class={styles.header_container}>
                عملیات
              </div>
            </th>
          </tr>
        </thead>
        {/* <!-- پایان هدر --> */}


        {/* <!-- شروع body --> */}
        <tbody>
          {currentRows.map((row, index) => (
            <tr key={index}>
              <td>
                <div className={common.checkbox_container}>
                  <label className={common.checkbox} style={{ fontFamily: 'Arial' }}>
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(index)} // بررسی وضعیت انتخاب
                      onChange={() => clickedRow(index)} // تغییر وضعیت تکی
                      className={common.hidden_checkbox}
                    />
                    <span className={common.checkmark}></span>
                    {indexOfFirstRow + index + 1}
                  </label>
                </div>

              </td>
              <td>{row.name}</td>
              <td>{row.startDate}</td>
              <td>{row.endDate}</td>
              <td>{row.reviewDate}</td>
              <td>{row.priority}</td>
              <td>
                <div class={common.menu_container}>
                  {/* <!-- دکمه سه نقطه  --> */}
                  <button class={common.three_dotsPhase} onClick={toggleMenu(index)}>
                    ...
                  </button>

                  {/* منو فقط برای سطر انتخاب‌شده نمایش داده شود */}
                  {openMenuRow === index && (
                    <div class={common.dropdown_menuRowPhase} style={{ display: "block" }} id="dropdownMenuRowPhase">
                      <ul>
                        <li onClick={(event) => handleEditPhase(index)(event)}>ویرایش</li>
                        <li onClick={() => handleRemovePhase(index)}>حذف</li>
                        <li onClick={() => handleStartPhase(index)}>شروع</li>
                        <li onClick={() => handleFinishPhase(index)}>خاتمه</li>
                      </ul>
                      {showEditPhase && activeIndex === index && (
                        <PhaseEdit data={currentRows[activeIndex]} onClickClose={handleCloseEditPhase} />
                      )}
                    </div>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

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

export default function Phases() {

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

  //==========================================================

  //  باتن سه نقطه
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

  useEffect(() => {
    window.addEventListener("click", closeMenu);
    return () => {
      window.removeEventListener("click", closeMenu);
    };
  }, []);

  //========================================================
  // باتن های موجود در منوی باتن سه نقطه

  // سطر های سلکت شده را از دیتابیس حذف کن
  const handleRemoveRows = (event) => {

  }
  const handleOutputPDF = (event) => {

  }
  const handleOutputDB = (event) => {

  }
  const handleOutputWord = (event) => {

  }

  //========================================================
  // دکمه افزودن فاز جدید

  const [showAddPhase, setShowAddPhase] = useState(false);

  const handleNewPhase = (event) => {
    setShowAddPhase(true); // نمایش کامپوننت AddPhase
  }

  // بستن کامپوننت AddPhase
  const handleClosePhase = () => {
    setShowAddPhase(false);
  };

  //========================================================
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

  //========================================================
  // داده فاز جدید میرسد


  return (
    <div class={`${styles.main_container} ${outputStyles.font_arabic_medium}`}>
      {/* <!-- فاز div --> */}
      <div class={styles.div_para_phases}>

        {!isMax && (
          <button onClick={handleMaximise}>
            <img src={maximise} class={styles.maximise} />
          </button>
        )}

        <h2 class={`${styles.h2_phases} ${outputStyles.font_arabic_bold}`}>
          فازها
        </h2>
      </div>
      {/* <!----> */}


      {/* <!-- div محتوای اصلی شامل جدول و سرچ بار --> */}
      <div class={styles.main_content}>

        {/* <!-- div شامل سرچ بار و باتن افزودن --> */}
        <div class={styles.div_btn_search}>

          {/* <!-- div سرچ بار --> */}
          <div class={styles.div_relative}>
            <input class={styles.input_search} type="text" placeholder="اینجا جست و جو کنید..." />
            <span class={styles.span_search}>
              <button>
                <img src={search} alt="Search Icon" class={styles.icon_search} />
              </button>
            </span>
            {/* <!-- add button --> */}
            <button class={styles.btn_new} onClick={handleNewPhase}>
              + جدید
            </button>

            {/* نمایش کامپوننت AddPhase */}
            {showAddPhase && (
              <AddPhase onClickClose={handleClosePhase} />
            )}

            {/* <!----> */}
          </div>
          {/* <!----> */}

          {/* <!-- منوی سه نقطه و دکمه ها div --> */}
          <div class={common.menu_container}>

            {/* <!-- دکمه سه نقطه  --> */}
            <button class={common.three_dotsPhase} onClick={toggleMenu}>
              ...
            </button>
            {isMenuOpen && (
              <div class={common.dropdown_menuTablePhase} style={{ display: "block" }} id="dropdownMenuTablePhase">
                <ul>
                  <li onClick={handleOutputWord}>خروجی گرفتن به فرمت <span>word</span></li>
                  <li onClick={handleOutputPDF}>خروجی گرفتن به فرمت <span>PDF</span></li>
                  <li onClick={handleOutputDB}>خروجی گرفتن به فرمت <span>DB</span></li>
                  <li onClick={handleRemoveRows}>حذف ردیف های انتخاب شده</li>
                </ul>
              </div>
            )}

          </div>
        </div>
        {/* <!-- div پایان شامل سرچ بار و باتن افزودن --> */}

        {/* <!-- شروع جدول فاز --> */}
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
