import React from "react";

function Dialog({ children, onClick, open, className }) {
  const dialogBackdrop = document.getElementById("dialogBackdrop");
  const dialog = document.getElementById("dialog");
  dialogBackdrop?.addEventListener("click", function (event) {
    if (event.target === dialogBackdrop) {
      onClick();
    }
  });
  let cls = open ? " block" : " hidden";
  return (
    <div
      id="dialogBackdrop"
      className={
        ` fixed inset-0 z-[999] grid h-screen w-screen place-items-center bg-black bg-opacity-60 backdrop-blur-sm transition-opacity duration-300 ` +
        cls
      }
    >
      <div
        id="dialog"
        className={`relative m-4 w-fit min-w-[40%] rounded-lg bg-white font-sans text-base font-light leading-relaxed text-blue-gray-500 antialiased shadow-2xl ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

export default Dialog;
