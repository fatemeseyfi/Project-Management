import React, { useState, useEffect, useRef } from "react";

import styles from './Dictionary.module.css'
import outputStyles from '../../../styles/output.module.css'
import pagination from '../Pagination.module.css'


import maximise from "../../../icons/maximise-frame.png";
import search from "../../../icons/search-normal.png";
import reqtitle from "../../../icons/ReqTitle.png";
import expicon from "../../../icons/expicon.png";
import right from "../../../icons/chevron-right.png";
import left from "../../../icons/chevron-left (2).png";

const data = [
  {
    word: "UseCase",
    eng: "UseCase",
    exp: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد"
  },
  {
    word: "UseCase",
    eng: "UseCase",
    exp: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد"
  },
  {
    word: "UseCase",
    eng: "UseCase",
    exp: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد"
  },
  {
    word: "UseCase",
    eng: "UseCase",
    exp: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد"
  },
  {
    word: "UseCase",
    eng: "UseCase",
    exp: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد"
  },
  {
    word: "UseCase",
    eng: "UseCase",
    exp: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد"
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


  return (
    <table class={`${styles.table} ${outputStyles.font_arabic_medium}`} id={styles.dictionary_table}>
      {/* <!-- شروع هدر جدول --> */}
      <thead>
        <tr>
          <th class={styles.col1}>
            <div class={styles.header_row_container}>
              <label class={styles.checkbox}>
                <input type="checkbox" class={styles.hidden_checkbox} />
                <span class={styles.checkmark}></span>
                ردیف
              </label>
            </div>
          </th>
          <th class={styles.col2}>
            <div class={styles.t_header_container}>
              <img src={reqtitle} alt="h_title_icon" />
              <label>واژه</label>
            </div>
          </th>
          <th class={styles.col2}>
            <div class={styles.t_header_container}>
              <img src={reqtitle} alt="h_title_icon" />
              <label>معادل انگلیسی</label>
            </div>
          </th>

          <th class={styles.col3}>
            <div class={styles.t_header_container}>
              <img src={expicon} alt="h_exp_icon" />
              <label>توضیحات</label>
            </div>
          </th>

          <th class={styles.col4}>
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
                <input
                      type="checkbox"
                      checked={selectedRows.includes(index)} // بررسی وضعیت انتخاب
                      onChange={() => clickedRow(index)} // تغییر وضعیت تکی
                      className={styles.hidden_checkbox}
                    />
                    <span className={styles.checkmark}></span>
                    {indexOfFirstRow + index + 1}
                </label>
              </div>
            </td>
            <td>
              <span>{row.word}</span>
            </td>
            <td>
              <span>{row.eng}</span>
            </td>
            <td>
              <span class={styles.td_explanation}>{row.exp}</span>
            </td>
            <td>
              {/* <!-- منوی سه نقطه و دکمه ها div --> */}
              <div class={styles.menu_container}>
                {/* <!-- دکمه سه نقطه  --> */}
                <button class={styles.three_dotsRowDictionary}>
                  ...
                </button>

                <div class={styles.dropdown_RowDictionary} id="dropdownRowDictionary">
                  <ul>
                    <li id="openModalBtn3">نمایش جزئیات</li>
                    <li id="openModalBtn2">ویرایش</li>
                    <li>حذف</li>
                  </ul>
                </div>
              </div>
            </td>
          </tr>
        ))}

      </tbody>
      {/* <!-- پایان بادی --> */}
    </table>)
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


export default function Dictionary() {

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

  return (
    <div class={`${styles.container} ${outputStyles.font_arabic_medium}`}>

      {/* <!-- واژه نامه div --> */}
      <div class={styles.title_div}>

        <img src={maximise} class={styles.maximise_icon} />

        <h2 class={`${styles.title} ${outputStyles.font_arabic_bold}`}>
          واژه نامه
        </h2>
      </div>
      {/* <!----> */}

      {/* <!-- div محتوای اصلی شامل جدول و سرچ بار --> */}
      <div class={styles.search_btn_table}>

        {/* <!-- div شامل سرچ بار و باتن افزودن --> */}
        <div class={styles.search_btn}>

          {/* <!-- div سرچ بار --> */}
          <div class={styles.search_bar}>
            <input class={styles.search_field} type="text" placeholder="اینجا جست و جو کنید..." />
            <span class={styles.search_span}>
              <button>
                <img src={search} alt="Search Icon" class={styles.search_icon} />
              </button>
            </span>
            {/* <!-- add button --> */}
            <button class={styles.add_btn} id="openModalBtn1">
              + جدید
            </button>
            {/* <!----> */}
          </div>
          {/* <!----> */}

          {/* <!-- منوی سه نقطه و دکمه ها div --> */}
          <div class={styles.menu_container}>

            {/* <!-- دکمه سه نقطه  --> */}
            <button class={styles.three_dotsDictionary} >
              ...
            </button>

            <div class={styles.dropdown_menuTableDictionary} id="menuTableDictionary">
              <ul>
                <li>خروجی گرفتن به فرمت <span>word</span></li>
                <li>خروجی گرفتن به فرمت <span>PDF</span></li>
                <li>خروجی گرفتن به فرمت <span>DB</span></li>
                <li>حذف ردیف های انتخاب شده</li>
              </ul>
            </div>
          </div>
        </div>
        {/* <!-- div پایان شامل سرچ بار و باتن افزودن --> */}

        {/* <!-- شروع جدول واژه نامه --> */}
        <TableComponent
          data={data}
          currentPage={currentPage}
          rowsPerPage={rowsPerPage}
        />        {/* <!-- پایان جدول --> */}
        {/* <!----> */}

        {/* <!-- Pagination --> */}
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          handlePageChange={handlePageChange}
        />
        {/* <!-- پایان pagination --> */}
      </div>
      {/* <!-- div پایان محتوای اصلی شامل جدول و سرچ بار --> */}
    </div>
  )
}