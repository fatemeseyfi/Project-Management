import React, { useState, useEffect, useRef } from "react";

import Member from "../Member/Member";
import PhaseEdit from "../Phase Edit/PhaseEdit";
import AddPhase from "../Add New Phase/AddPhase";

import styles from './Team.module.css'
import common from '../Common.module.css'
import outputStyles from '../../../styles/output.module.css'
import pagination from '../Pagination.module.css'

import maximise from "../../../icons/maximise-frame.png";
import search from "../../../icons/search-normal.png";
import right from "../../../icons/chevron-right.png";
import left from "../../../icons/chevron-left (2).png";
import person_alt from "../../../icons/person-alt.png";
import info from "../../../icons/info.png";
import person_check from "../../../icons/person-check.png";
import up from "../../../icons/up-vector.png";

const data = [

    {
        avatar: require("../../../icons/Avatar.png"),
        profile: require("../../../icons/prof.jfif"),
        name: "فاطمه سیفی",
        username: "fatemeseiyfi",
        role: "manager",
        level: "manager",
        start: "18 فروردین",
        end: "19 فروردین",
        stat: "در حال همکاری",
        history: [
            {
                date: "18 اردیبهشت، 1403",
                stat: "فاطمه سیفی وضعیت فاز پایه را از در حال جریان به خاتمه یافته تغییر داد.",
                unread: true,
            },
            {
                date: "18 اردیبهشت، 1403",
                stat: " فاطمه سیفی فايل مستندات 1.pdf را اضافه کرد.",
                unread: false,
            }

        ],
    },
    {
        avatar: require("../../../icons/Avatar.png"),
        profile: require("../../../icons/prof.jfif"),
        name: "فاطمه سیفی",
        username: "fatemeseiyfi",
        role: "manager",
        level: "manager",
        start: "18 فروردین",
        end: "19 فروردین",
        stat: "در حال همکاری",
        history: [
            {
                date: "18 اردیبهشت، 1403",
                stat: "فاطمه سیفی وضعیت فاز پایه را از در حال جریان به خاتمه یافته تغییر داد.",
                unread: true,
            },
            {
                date: "18 اردیبهشت، 1403",
                stat: " فاطمه سیفی فايل مستندات 1.pdf را اضافه کرد.",
                unread: false,
            }

        ],
    },
    {
        avatar: require("../../../icons/Avatar.png"),
        profile: require("../../../icons/prof.jfif"),
        name: "فاطمه سیفی",
        username: "fatemeseiyfi",
        role: "manager",
        level: "manager",
        start: "18 فروردین",
        end: "19 فروردین",
        stat: "در حال همکاری",
        history: [
            {
                date: "18 اردیبهشت، 1403",
                stat: "فاطمه سیفی وضعیت فاز پایه را از در حال جریان به خاتمه یافته تغییر داد.",
                unread: true,
            },
            {
                date: "18 اردیبهشت، 1403",
                stat: " فاطمه سیفی فايل مستندات 1.pdf را اضافه کرد.",
                unread: false,
            }

        ],
    }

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

    // باتن پایان همکاری
    const handleFinishCooperation = (index) => (event) => {
        event.stopPropagation();
                // to-do


    }

    //--------------------------------------------------------------------

    const [selectedMemberId, setSelectedMemberId] = useState(null);

    const [showMember, setShowMember] = useState(false);
    const [activeIndex, setActiveIndex] = useState(null); // ذخیره ایندکس موردنظر


    const handleCloseMember = async () => {
        setActiveIndex(null); // ریست کردن ایندکس
        await new Promise((resolve) => setTimeout(resolve, 0)); // انتظار برای اعمال state
        setShowMember(false);
    };

    // باتن مشاهده جزئیات
    const handleMemberView = (index) => (event) => {
        event.stopPropagation(); // جلوگیری از انتشار کلیک
        const selectedId = data[index].id; // گرفتن id بر اساس index
        setSelectedMemberId(selectedId); // تنظیم id در state

        setActiveIndex(index); // ذخیره ایندکس گزینه
        setShowMember(true);
    }

    useEffect(() => {
        window.addEventListener("click", closeMenu);
        return () => {
            window.removeEventListener("click", closeMenu);
        };
    }, []);

    // =====================================================================
    // باتن پایان همکاری کامپوننت member
    const handleEndCoop = (event) => {
        event.stopPropagation();
        // to-do

    }

    return (
        <div>
            <table class={`${styles.table} ${outputStyles.font_arabic_medium}`} id={styles.table_team}>
                {/* <!-- شروع هدر جدول --> */}
                <thead>
                    <tr>
                        <th class={styles.col1}>
                            <div class={common.header_row_container}>
                                <label class={common.checkbox}>
                                    <input type="checkbox"
                                        class={common.hidden_checkbox}
                                        checked={allClicked}
                                        onChange={handleHeaderCheckboxChange} />
                                    <span class={common.checkmark}></span>
                                    ردیف
                                </label>
                            </div>
                        </th>
                        <th class={styles.col2}>
                            <div class={styles.header_container}>
                                <img src={person_alt} alt="h-name-icon" />
                                <label>نام و نام خانوادگی</label>
                            </div>
                        </th>
                        <th class={styles.col3}>
                            <div class={styles.header_container}>
                                <img src={info} alt="h-role-icon" />
                                <label>نقش</label>
                            </div>
                        </th>
                        <th class={styles.col3}>
                            <div class={styles.header_container}>
                                <img src={person_check} alt="h-level-icon" />
                                <label> سطح</label>
                            </div>
                        </th>
                        <th class={styles.col4}>
                            <div class={styles.header_container}>
                                عملیات
                            </div>
                        </th>
                    </tr>
                </thead>
                {/* <!-- پایان هدر -->   */}

                {/* <!-- شروع tbody --> */}
                <tbody>
                    {currentRows.map((row, index) => (

                        <tr key={index}>
                            <td>
                                <div class={common.header_container}>
                                    <label class={common.checkbox} style={{ fontFamily: 'Arial' }}>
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
                            <td>
                                <div class={styles.tr_second_column}>
                                    <img src={row.avatar} alt="icon" className={styles.table_avatar}/>
                                    <div class={styles.div_member_name}>
                                        <span class={styles.td_member_name}>{row.name}</span>
                                        <span class={styles.td_member_username}>
                                            {row.username}
                                        </span>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <span>{row.role}</span>
                            </td>
                            <td>
                                <span>{row.level}</span>
                            </td>
                            <td>
                                {/* <!-- منوی سه نقطه و دکمه ها div --> */}
                                <div class={common.menu_container}>
                                    {/* <!-- دکمه سه نقطه  --> */}
                                    <button class={common.three_dotsMember} onClick={toggleMenu(index)}>
                                        ...
                                    </button>
                                    {openMenuRow === index && (

                                        <div class={common.dropdown_menuRowMember} style={{ display: "block" }} id="dropdownMenuRowMember">
                                            <ul>
                                                <li onClick={() => handleFinishCooperation(index)}>پایان همکاری</li>
                                                <li onClick={(event) => handleMemberView(index)(event)}>مشاهده جزئیات</li>
                                            </ul>
                                            {showMember && activeIndex === index && (
                                                <Member member={currentRows[activeIndex]} handleEndCoop={handleEndCoop} onClickClose={handleCloseMember} />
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


export default function Members() {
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
    // دکمه افزودن عضو جدید
    const handleNewMember = (event) => {
        event.stopPropagation();
        // to-do
    }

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


    return (
        <div className={`${styles.main_container} ${outputStyles.font_arabic_medium}`}>

            {/* <!-- ممبر div --> */}
            <div className={styles.div_members}>
                {!isMax && (
                    <button onClick={handleMaximise}>
                        <img src={maximise} class={styles.maximise} />
                    </button>
                )}
                <h3 class={`${styles.team} ${outputStyles.font_arabic_bold}`}>
                    تیم
                </h3>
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
                        <button class={styles.btn_new} onClick={handleNewMember}>
                            + جدید
                        </button>
                        {/* <!----> */}
                    </div>
                    {/* <!----> */}

                    {/* <!-- منوی سه نقطه و دکمه ها div --> */}
                    <div class={common.menu_container}>

                        {/* <!-- دکمه سه نقطه  --> */}
                        <button class={common.menu_container} onClick={toggleMenu}>
                            ...
                        </button>
                        {isMenuOpen && (
                            <div class={common.dropdown_menuTableMember} style={{ display: "block" }} id="dropdownMenuTableMember">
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

                {/* <!-- شروع جدول ممبر --> */}
                <TableComponent
                    data={data}
                    currentPage={currentPage}
                    rowsPerPage={rowsPerPage}
                />                {/* <!-- پایان جدول --> */}
                {/* <!----> */}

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
            {/* <!-- div پایان محتوای اصلی شامل جدول و سرچ بار -->     */}
        </div>
    )
}