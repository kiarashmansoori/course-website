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

function CommentTable({ comments, setUser, total, page, setPage }) {
  console.log(comments);
  const [open, setOpen] = useState(false);
  const [modalForm, setModalForm] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    role: "",
  });
  function openModal(comments) {
    setOpen(true);
    setModalForm({
      id: comments._id,
      name: comments.name,
      email: comments.email || "",
      phone: comments.phone,
      role: comments.role,
    });
  }
  return (
    <>
      <Table>
        <TableHeader className="text-right">
          <TableRow>
            <TableHead className="text-right">کاربر</TableHead>
            <TableHead className="text-right">دوره </TableHead>
            <TableHead className="text-right">متن کامنت</TableHead>
            <TableHead className="text-right">وضعیت</TableHead>
            <TableHead className="text-right">تاریخ </TableHead>
            <TableHead className="text-right"> عملیات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {comments.map((comment) => (
            <Rows
              openModal={openModal}
              comments={comment}
              key={comment._id}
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
    </>
  );
}

function Rows({ comments, openModal }) {
  return (
    <TableRow>
      <TableCell>
        <div className="flex flex-col">
          <span>{comments.user.name || "_"}</span>
          <span>{comments.user.phone || "_"}</span>
        </div>
      </TableCell>
      <TableCell>{comments.course.title}</TableCell>
      <TableCell>{comments.text || "_"}</TableCell>
      <TableCell>{comments.isApproved ? "تایید شده" : "درانتظار"}</TableCell>
      <TableCell>date</TableCell>
      <TableCell>
        <Button
          onClick={() => openModal(comments)}
          className="text-xs bg-stone-600 text-stone-200 cursor-pointer"
        >
          پاسخ دادن
        </Button>
        <Button className="text-xs bg-stone-600 text-stone-200 cursor-pointer">
          تایید
        </Button>
        <Button className="text-xs bg-stone-600 text-stone-200 cursor-pointer">
          حذف
        </Button>
      </TableCell>
    </TableRow>
  );
}

export default CommentTable;
