# Hotel Management — Project Definition

## Table of Contents

- [Overview](#overview)
- [Recommendations](#recommendations)
- [General Background](#general-background)
- [Interviews](#interviews)
  - [Hotel Owner](#hotel-owner)
  - [Selahattin Alkomut — Manager (Human Resources)](#selahattin-alkomut--manager-human-resources)
  - [Levent Sişarpsoy — Manager (Sales Department)](#levent-sişarpsoy--manager-sales-department)
  - [Gülay Aydınlık — Head of Reception](#gülay-aydınlık--head-of-reception)
  - [Selahattin Karadibag — IT Manager](#selahattin-karadibag--it-manager)
- [Summary: Requirements](#summary-requirements)

---

## Overview

**Hotel Management** is an automation system used by hotels operating in holiday resort areas. The installation cost of the project is around **$8,000 per hotel**. The project has a complex structure consisting of **management**, **reservation** and **web** modules.

---

## Recommendations

- **Reception and management modules** can be built as desktop (Windows) applications. Users are generally more familiar with desktop applications and prefer using them.
- **Reservation module** covers only room tracking, reservations, rentals and billing.
  - Reception staff must also be able to see reservations made by customers through the web module.
  - Employee records and accounting are **not** part of this module (they belong to the management module).
  - The module must include **daily exchange rates**; web services can be used for this.
- **Management module**:
  - Must be able to monitor all operations of the reservation module.
  - Must be able to intervene in the web part (e.g. change the prices shown on the website).
  - Must keep staff records; staff shift hours, wages and similar records must be tracked here.
- **Web module**:
  - Presents the hotel to customers.
  - Allows customers to make reservations or purchase holidays online.
  - Customers who book here must appear in the reservation module, so that **no conflicts** occur in sales.

---

## General Background

Hotel Management is a **5-star** hotel operating in the **Kemer** region.

### Staff

| Role                    | Count |
| ----------------------- | ----: |
| Receptionist            |     7 |
| Housekeeper             |    11 |
| Cook                    |    11 |
| Waiter                  |    13 |
| Electrician             |     1 |
| IT manager              |     1 |

The hotel currently has an application that keeps its records, storing its data in **MS Access 2000**.

You have been hired to write a new application that meets all of the hotel's needs.

---

## Interviews

### Hotel Owner

#### Workflow

Customers rent rooms either **online** or directly at the **hotel reception**. Reservations made online in advance receive special discounts.

#### Room layout

There are no rooms on the ground floor. The hotel has 4 floors:

| Floor | Room Type                                       | Count |
| ----- | ----------------------------------------------- | ----: |
| 1     | Single                                          |    10 |
| 1     | Triple (three single beds)                      |    10 |
| 2     | Single                                          |    10 |
| 2     | Twin (two single beds)                          |    10 |
| 3     | Double (double bed)                             |    10 |
| 3     | Triple (one single + one double bed)            |    10 |
| 4     | Double (double bed)                             |    10 |
| 4     | Quad (1 double + 2 single beds)                 |     6 |
| 4     | King suite                                      |     1 |

#### Room features

- **Balcony:** Rooms on the 3rd and 4th floors.
- **Minibar:** All rooms except single rooms.
- **Standard (all rooms):** Air conditioning, TV, hair dryer, wireless internet.

#### Packages

- **Full board**
- **All inclusive**

#### Check-in / Check-out rules

- Customers can check in at any time of day; however, a check-in is considered to have happened at **14:00** that day.
- Check-out must be completed by **10:00** in the morning.
- The time in between is reserved for cleaning and preparing the room.

#### Current problems

- With the current program, room rentals are recorded, but the receptionist has to **manually check** which rooms are free before renting them.
- When a room needs maintenance or rearrangement, managers **mark it as occupied** for that day to prevent it from being rented. This **must not affect accounting records or calculations**.

#### Requested deliverables

Two programs and a website working with them.

**1. Reception application** — Allows the receptionist to track and rent rooms without any conflicts:

- Check room status; give **reminders** for tracking and maintenance of rooms that will be vacated or have been vacated that day.
- When renting a room, the receptionist must see a clear list of **available rooms with their features**.
- Calculate the price based on **room type** (single, double, king suite, etc.), **package** (full board / all inclusive) and **number of days**.

**2. Website** — A site promoting the hotel:

- Visitors must be able to learn about all of the hotel's facilities.
- Reservations must be possible through the site; just like in the reservation program, available rooms must be shown with their prices and features.
- The website and the reservation program must work in **coordination** so that no conflicts occur in reservations and rentals.
  > Example: If one customer books by phone and another books online for the same room at the same time, the program must allow **only one** of them.
- **User registration** is required:
  - To inform customers about campaigns and events organized during holiday seasons,
  - To prevent fake reservations.

---

### Selahattin Alkomut — Manager (Human Resources)

#### Staff files

- The management module must contain the file information of all employees: **phone, address, hourly wage**, etc.
- It must be able to store shift hours.
- **No one other than managers** may access this module.

#### Shifts

| Shift     | Hours         |
| --------- | ------------- |
| Morning   | 08:00 – 16:00 |
| Evening   | 16:00 – 00:00 |
| Night     | 00:00 – 08:00 |

- Every employee has **one day off per week**.
- **Reception:** While one of the 7 receptionists is off, each shift has 2 employees, for a total of 6 per day.
- **Other staff** (cooks, housekeepers, etc.): Work **double shifts**, excluding the night shift.
- **Electrician and IT manager:** Regular working hours **08:00 – 18:00**.
  - They sometimes work **overtime**; overtime must also be recorded in the program.

#### Payroll

- Except for managers, employees are paid on an **hourly basis**.
- Each employee has an **hourly wage** specified in their contract.
- The program must keep these records and, based on shift hours, calculate the **salary to be paid at the end of the month**.
- **Managers are paid a monthly salary.**

---

### Levent Sişarpsoy — Manager (Sales Department)

Returning customers are important.

#### Customer tracking

The management module must show:

- Which customer is staying in which room,
- Who made the reservation,
- Whether the customer has visited the hotel in **previous years**.

#### Website

- The site must be **attractive** and **easy to use**.
- Early reservations make operations easier; therefore, reservations made through the site must receive a discount proportional to **how early** they are made.

#### Early booking discounts (web only)

| Condition                                                  | Discount |
| ---------------------------------------------------------- | -------: |
| **All inclusive** reservation made at least **1 month** in advance |   18% |
| **Full board** reservation made at least **1 month** in advance    |   16% |
| Any reservation made at least **3 months** in advance              |   23% |

#### Pricing

- Prices vary; they are set about **4 months in advance**, considering market conditions and the season.
- Prices must be enterable from the **management module**.
- Prices are set **per night**.

#### Reporting to the governorship

- The program must report the **identity information of staying guests to the governorship daily**.
- This reporting must be done via an **XML web service**.

---

### Gülay Aydınlık — Head of Reception

#### Extra charges

- Calculating the **extra expenses** of customers without the all-inclusive package at check-out is a problem.
- The reception module must be able to calculate these extra charges.

#### Turkish ID number lookup

- Some customers' Turkish ID (T.C. Kimlik) numbers may not be printed on their ID cards.
- In this case, the **T.C. ID number lookup** service of the General Directorate of Population and Citizenship Affairs is used.
- The program should perform this lookup **automatically**.

---

### Selahattin Karadibag — IT Manager

#### Database

- The database must be **easy to install** and **back up**.
- The IT manager must be given a special **permission** that allows them, through the program, to:
  - Take backups,
  - Restore a backup.
- The machines hosting the database may change; the program must be **flexible** about such changes (e.g. connection settings must be configurable).

#### Current infrastructure

| Location               | Computers |
| ---------------------- | --------: |
| Reception              |         4 |
| Bar                    |         1 |
| Poolside snack bar     |         1 |
| Manager offices        |         6 |
| Servers                |         2 |

- Client machines run **Windows XP Home Edition**.
- **Server 1:** Windows Server 2003; hosts the mail server and the Access files. Joined to the domain.
- **Server 2:** Windows XP Professional; used only for the wireless internet service. **Not joined to the domain.**
- All machines except Server 2 are joined to the domain.

---

## Summary: Requirements

### Modules

| Module        | Users            | Core Responsibilities |
| ------------- | ---------------- | --------------------- |
| Reservation / Reception | Receptionists | Room tracking, listing available rooms, reservations, rentals, price calculation, extra charges, daily exchange rates, viewing web reservations, Turkish ID lookup |
| Management    | Managers         | Monitoring all reservation operations, entering prices, changing web prices, marking rooms for maintenance, staff/shift/payroll management, customer history, governorship reporting |
| Web           | Customers        | Hotel promotion, user registration, online reservations, early booking discounts |
| System / IT   | IT manager       | Database backup and restore, flexible database connection |

### Critical business rules

1. **Conflict prevention:** For concurrent reservations from web and reception for the same room and date range, only one must be accepted.
2. **Check-in/check-out times:** Check-in is considered 14:00, check-out 10:00.
3. **Rooms under maintenance:** Cannot be rented, but do not affect accounting records.
4. **Pricing:** Per night; calculated by room type + package + number of days.
5. **Web discounts:** 1 month ahead all inclusive 18%, 1 month ahead full board 16%, 3 months ahead 23%.
6. **Payroll:** Staff paid hourly (shifts + overtime), managers paid monthly.
7. **Authorization:** Management module accessible only to managers; backup only to IT permission.
8. **Daily reporting:** Identity information of staying guests is sent to the governorship via an XML web service.
