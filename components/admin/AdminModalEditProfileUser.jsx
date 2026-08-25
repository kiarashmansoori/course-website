import toast from "react-hot-toast";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import axios from "axios";

function AdminModalEditProfileUser({
  setUser,
  modalForm,
  open,
  setOpen,
  setModalForm,
}) {
  const editHandleSubmite = async (id) => {
    try {
      const { data } = await axios.patch(`/api/admin/users/${id}`, modalForm);
      if (data.success) {
        const updateUser = data.user;
        toast.success("تغییرات با موفقیت اعمال شد");
        setOpen(false);
        setUser((users) =>
          users.map((user) =>
            user._id == id ? { ...user, ...updateUser } : user,
          ),
        );
      }
    } catch (error) {
      toast.error("خطای سرور");
      console.log(error);
    }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="pt-5 ">ویرایش اطلاعات کاربر</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">نام</Label>
            <Input
              id="name"
              value={modalForm.name}
              onChange={(e) =>
                setModalForm({ ...modalForm, name: e.target.value })
              }
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="phone">شماره موبایل</Label>
            <Input
              disabled
              id="phone"
              value={modalForm.phone}
              onChange={(e) =>
                setModalForm({ ...modalForm, phone: e.target.value })
              }
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="email">ایمیل</Label>
            <Input
              id="email"
              value={modalForm.email}
              onChange={(e) =>
                setModalForm({ ...modalForm, email: e.target.value })
              }
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">نقش کاربر</Label>
            <Select
              value={modalForm.role}
              onValueChange={(value) =>
                setModalForm({ ...modalForm, role: value })
              }
            >
              <SelectTrigger id="role" className="w-full">
                <SelectValue>
                  {modalForm.role === "admin" ? "ادمین" : "کاربر عادی"}
                </SelectValue>
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="user">کاربر عادی</SelectItem>
                <SelectItem value="admin">ادمین</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={() => setOpen(false)} variant="outline">
            انصراف
          </Button>
          <Button
            onClick={() => editHandleSubmite(modalForm.id)}
            className=" bg-stone-800 text-stone-200 cursor-pointer"
          >
            ذخیره تغییرات
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AdminModalEditProfileUser;
