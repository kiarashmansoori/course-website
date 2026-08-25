"use client";
import { useState } from "react";
import { Button } from "../ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import AdminModalEditProfileUser from "./AdminModalEditProfileUser";
import TablePagination from "../Pagination";

function AdminTable({ users, setUser, total, page, setPage }) {
  const [open, setOpen] = useState(false);
  const [modalForm, setModalForm] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    role: "",
  });
  function openModal(users) {
    setOpen(true);
    setModalForm({
      id: users._id,
      name: users.name,
      email: users.email || "",
      phone: users.phone,
      role: users.role,
    });
  }
  return (
    <>
      <Table>
        <TableHeader className="text-right">
          <TableRow>
            <TableHead className="text-right">نام</TableHead>
            <TableHead className="text-right">شماره موبایل</TableHead>
            <TableHead className="text-right">ایمیل</TableHead>
            <TableHead className="text-right">نقش</TableHead>
            <TableHead className="text-right">تایید شده</TableHead>
            <TableHead className="text-right">تاریخ ثبت نام</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <Rows
              openModal={openModal}
              users={user}
              key={user._id}
              setOpen={setOpen}
            />
          ))}
        </TableBody>
      </Table>
      {open && (
        <AdminModalEditProfileUser
          setUser={setUser}
          modalForm={modalForm}
          setModalForm={setModalForm}
          open={open}
          setOpen={setOpen}
        />
      )}
      <TablePagination total={total} page={page} setPage={setPage} />
    </>
  );
}

function Rows({ users, openModal }) {
  return (
    <TableRow>
      <TableCell>{users.name || "_"}</TableCell>
      <TableCell>{users.phone}</TableCell>
      <TableCell>{users.email || "_"}</TableCell>
      <TableCell>
        {users.role == "admin" ? (
          <span className="bg-stone-400 py-0.5 px-2 text-stone-950 rounded-md">
            ادمین
          </span>
        ) : (
          <span>کاربر عادی</span>
        )}
      </TableCell>
      <TableCell>{users.isVerified ? "بله" : "خیر"}</TableCell>
      <TableCell>
        {new Date(users.createdAt).toLocaleDateString("fa-IR")}
      </TableCell>
      <TableCell>
        <Button
          onClick={() => openModal(users)}
          className="text-xs bg-stone-600 text-stone-200 cursor-pointer"
        >
          ویرایش اطلاعات
        </Button>
      </TableCell>
    </TableRow>
  );
}

export default AdminTable;
