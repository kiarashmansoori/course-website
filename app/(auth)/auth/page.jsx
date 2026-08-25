"use client";
import AceptPhone from "@/components/AceptPhone";
import SendPhone from "@/components/SendPhone";
import { useState } from "react";

function Page() {
  const [phone, setPhone] = useState("");
  const [isCodeSent, setIsCodeSent] = useState(false);

  return (
    <div className="flex justify-center  items-center min-h-screen bg-stone-950 bg-[radial-gradient(ellipse_at_top,rgba(120,113,108,0.20),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(87,83,78,0.15),transparent_40%)] ">
      {isCodeSent ? (
        <AceptPhone
          phone={phone}
          setIsCodeSent={setIsCodeSent}
          isCodeSent={isCodeSent}
        />
      ) : (
        <SendPhone
          phone={phone}
          setPhone={setPhone}
          setIsCodeSent={setIsCodeSent}
        />
      )}
    </div>
  );
}

export default Page;
