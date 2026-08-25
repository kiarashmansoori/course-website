import { useEffect, useRef } from "react";

function InputOtp({ otp, setOtp }) {
  const inputeRef = useRef([]);
  //فوکوس اولیه
  useEffect(() => {
    inputeRef.current[0].focus();
  }, []);
  // انتقال به اینپوت بعدی و سیو مقاپیر اینپوت ها داخل استیت
  const handleChange = (e, index) => {
    const updateOtp = [...otp];
    updateOtp[index] = e.target.value;
    setOtp(updateOtp);
    if (e.target.value.length === 1 && index < 4) {
      inputeRef.current[index + 1].focus();
    }
  };
  //پاک کردن مقادیر اینپوت
  function handleBackSpace(e, index) {
    if (e.key == "Backspace") {
      if (otp[index] == "" && index > 0) {
        const updateOtp = [...otp];
        updateOtp[index - 1] = "";
        setOtp(updateOtp);

        inputeRef.current[index - 1].focus();
      } else {
        const updateOtp = [...otp];
        updateOtp[index] = "";
        setOtp(updateOtp);
      }
    }
  }
  return (
    <>
      {[...Array(5)].map((_, index) => (
        <input
          key={index}
          ref={(el) => (inputeRef.current[index] = el)}
          maxLength={1}
          value={otp[index]}
          inputMode="numeric"
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleBackSpace(e, index)}
          className="h-12 rounded-lg bg-stone-500 text-center text-xl outline-none focus:shadow-[rgba(50,50,93,0.25)_0px_13px_27px_-5px,rgba(0,0,0,0.3)_0px_8px_16px_-8px]"
        />
      ))}
    </>
  );
}

export default InputOtp;
